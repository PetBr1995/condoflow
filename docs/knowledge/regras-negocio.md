# Regras de Negócio do Projeto

## 1. Arquitetura Multi-Tenancy e Condomínio
- **Isolamento de Dados:** Todo registro (usuário, unidade, chamado, reserva, acesso) é estritamente vinculado a um `condominio_id`.
- **Código de Identificação:** Gerado automaticamente no salvamento com prefixo derivado do nome + 3 caracteres alfanuméricos aleatórios (ex: `CONDO1A2`).
- **Planos Contratados:**
  - `trial`: Teste gratuito (30 dias).
  - `basico`: Suporta até 50 unidades.
  - `pro`: Suporta até 150 unidades.
  - `enterprise`: Ilimitado.

---

## 2. Perfis, Permissões e Autenticação
- **Perfis de Usuário:**
  - `Síndico / Admin`: `is_sindico = True` ou `is_staff = True`. Acesso completo a relatórios, moradores, aprovação de chamados e configurações do condomínio.
  - `Morador`: Vinculado a uma unidade (`endereco`). Visualiza e gerencia apenas dados do seu próprio apartamento/bloco.
  - `Portaria / Operador`: Acesso à tela de Acessos/Totem para identificação facial e logs de entrada/saída.
- **Controle de Sessão:** JWT Bearer Token com payload customizado contendo dados do usuário, unidade e condomínio.

---

## 3. Biometria Facial e Portaria Inteligente
- **Pipeline Biométrico:** Rede neural YuNet (detector CNN e alinhamento de 5 marcos faciais) + SFace (vetorização em embeddings de 128 dimensões).
- **Limiar de Corte (Threshold):** Cosseno de similaridade mínimo de `0.50` (50%).
  - Similaridade >= 0.50: Acesso `autorizado`.
  - Similaridade < 0.50: Acesso sumariamente `negado`.
- **Estabilização do Totem:** Modo manual possui countdown visual de 2 segundos para focar a câmera e evitar fotos borradas por movimento (*motion blur*).
- **Auditoria de Acessos (`RegistroAcesso`):** Toda leitura (autorizada ou recusada) grava foto capturada em Base64, timestamp, dispositivo/totem, score de similaridade e motivo.

---

## 4. Gestão de Unidades e Convites
- **Código de Convite da Unidade:** Gerado no formato `{PREFIXO}-{BLOCO}{NUMERO}-{ALEATORIO}` (ex: `COND-A101-9F2B`) para auto-cadastro de novos moradores.
- **Visitantes e Prestadores:**
  - Cadastrados pelo morador ou portaria.
  - Recebem código de acesso único prefixado: `CF-XXXXXX`.
  - Possuem data/hora limite de expiração (`expira_em`).

---

## 5. Reservas de Áreas Comuns
- **Conflito de Horário:** Bloqueio automático de sobreposição de reservas para a mesma área comum na mesma data/período.
- **Bloqueios Administrativos:** Síndico pode criar `BloqueioAreaComum` para manutenção ou eventos oficiais.

---

## 6. Encomendas
- **Recebimento:** Registrado na portaria com código de rastreio e unidade de destino (`status: pendente`).
- **Retirada:** Baixa com carimbo de data/hora (`retirado_em`), mudando status para `entregue`.

---

## 7. Enquetes e Assembleias
- **Voto Único:** Validação estrita por unicidade de morador por enquete (`unique_together = ('enquete', 'usuario')`).
- **Enquetes Ativas:** Votação restrita ao período vigente (`data_fim`).

---

## 8. Financeiro e Cobranças
- [A definir]
