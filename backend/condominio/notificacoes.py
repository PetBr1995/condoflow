import hashlib
import hmac
import json
import logging
import threading
import urllib.error
import urllib.request
from django.utils import timezone

logger = logging.getLogger('condominio.notificacoes')

WEBHOOK_TIMEOUT_SECONDS = 5


def gerar_assinatura_hmac(secret: str, payload_bytes: bytes) -> str:
    """Gera assinatura HMAC-SHA256 para validação de autenticidade no receptor do webhook."""
    digest = hmac.new(secret.encode('utf-8'), payload_bytes, hashlib.sha256).hexdigest()
    return f"sha256={digest}"


def _enviar_webhook_async(log_id: int, webhook_url: str, webhook_secret: str, evento: str, payload_dict: dict) -> None:
    """Executa o disparo HTTP em thread daemon com timeout curto para nunca travar a portaria."""
    from .models import LogNotificacao

    payload_bytes = json.dumps(payload_dict, ensure_ascii=False, default=str).encode('utf-8')
    headers = {
        'Content-Type': 'application/json; charset=utf-8',
        'User-Agent': 'CondoFlow-Webhook/1.0',
        'X-CondoFlow-Event': evento,
        'X-CondoFlow-Delivery-Id': str(log_id),
    }
    if webhook_secret:
        headers['X-CondoFlow-Signature'] = gerar_assinatura_hmac(webhook_secret, payload_bytes)

    req = urllib.request.Request(webhook_url, data=payload_bytes, headers=headers, method='POST')

    try:
        with urllib.request.urlopen(req, timeout=WEBHOOK_TIMEOUT_SECONDS) as resp:
            status_code = getattr(resp, 'status', 200)
            LogNotificacao.objects.filter(pk=log_id).update(
                status='enviado',
                codigo_http=status_code,
                erro='',
                enviado_em=timezone.now()
            )
            logger.info("Webhook enviado (log=%d, evento=%s, status=%d)", log_id, evento, status_code)
    except urllib.error.HTTPError as e:
        LogNotificacao.objects.filter(pk=log_id).update(
            status='falha',
            codigo_http=e.code,
            erro=f"HTTP {e.code}: {e.reason}"[:500]
        )
        logger.warning("Falha HTTP no webhook (log=%d, evento=%s, status=%d)", log_id, evento, e.code)
    except Exception as e:
        LogNotificacao.objects.filter(pk=log_id).update(
            status='falha',
            erro=str(e)[:500]
        )
        logger.warning("Erro de rede no webhook (log=%d, evento=%s): %s", log_id, evento, e)


def disparar_evento(condominio, evento: str, payload: dict, destinatario: str = '') -> 'LogNotificacao':
    """
    Registra trilha de auditoria (LogNotificacao) e, se o condomínio possuir
    webhook_url configurada, dispara o evento de forma assíncrona com HMAC-SHA256.
    """
    from .models import LogNotificacao

    if not condominio:
        return None

    webhook_url = (getattr(condominio, 'webhook_url', '') or '').strip()
    webhook_secret = getattr(condominio, 'webhook_secret', '') or ''

    envelope = {
        'evento': evento,
        'condominio_id': condominio.id,
        'condominio_nome': condominio.nome,
        'timestamp': timezone.now().isoformat(),
        'dados': payload,
    }

    if not webhook_url:
        log = LogNotificacao.objects.create(
            condominio=condominio,
            evento=evento,
            destinatario=destinatario[:120],
            canal='interno',
            payload=envelope,
            status='ignorado',
            erro='Condomínio sem webhook_url configurada (registro auditado internamente).'
        )
        logger.info("Evento registrado internamente sem webhook (log=%d, evento=%s)", log.id, evento)
        return log

    log = LogNotificacao.objects.create(
        condominio=condominio,
        evento=evento,
        destinatario=destinatario[:120],
        canal='webhook',
        payload=envelope,
        status='pendente'
    )

    thread = threading.Thread(
        target=_enviar_webhook_async,
        args=(log.id, webhook_url, webhook_secret, evento, envelope),
        daemon=True
    )
    thread.start()
    return log
