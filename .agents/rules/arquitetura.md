# Mapa e Regras Técnicas do Projeto

- **Stack:**
  - **Frontend:** Angular 18 (Standalone Components) + TypeScript 5.5 + RxJS 7.8 + Angular Material / CDK 18.2 + Chart.js 4.5 + Capacitor 8.6 (Android/Mobile) + CSS Moderno com Design Tokens.
  - **Backend:** Python 3.12 + Django 5 + Django REST Framework + SimpleJWT + OpenCV 4.8+ Headless (Deep Learning: YuNet CNN + SFace 128D ONNX) + PostgreSQL / SQLite.

- **Pastas principais:**
  - `src/components/`: Componentes reutilizáveis compartilhados (`navbar`, `command-palette`).
  - `src/pages/`: Módulos de domínio e views completas (`acessos`, `dashboard`, `moradores`, `cadastro-morador`, `encomendas`, `reservas`, `chamados`, `avisos`, `enquetes`, `documentos`, `convite-publico`, `login`, `landing`).
  - `src/services/`: Camada de comunicação HTTP/API e lógica de negócio reativa (`auth.service.ts`, `acessos.service.ts`, `encomendas.service.ts`, `reservas.service.ts`, `avisos.service.ts`, `enquetes.service.ts`, `documentos.service.ts`).
  - `src/guards/`: Controle de acesso e proteção de rotas (`auth.guard.ts`, `redirect-authenticated.guard.ts`).
  - `src/interceptors/`: Injeção de autenticação JWT Bearer nas requisições HTTP (`auth.interceptor.ts`).
  - `backend/condominio/`: Aplicação Django central (`models.py`, `views.py`, `serializers.py`, `urls.py`, `permissions.py`, `facial_engine.py`, `tests.py` e pesos ONNX em `models_weights/`).

- **Padrões:**
  - **Tipagem estrita:** Sem `any`, uso rigoroso de interfaces e types para payloads de API e estados locais.
  - **Componentes enxutos:** Standalone components desacoplados da lógica de negócios e requisições HTTP, que residem exclusivamente nos `services/`.
  - **Tratamento explícito de erros:** Feedback visual imediato ao usuário (toasts, alertas, estados vazios) e tratamento defensivo via `catchError` no RxJS.
  - **Biometria segura:** Limiar estrito de similaridade cosseno (mínimo `0.50`) com YuNet + SFace para eliminação de falsos positivos e estabilização de captura.

- **Validação obrigatória do Dev:**
  - **Lint:** `npm run lint` (executa `tsc --noEmit` para validação estrita de tipos e sintaxe)
  - **Build:** `npm run build` (executa `ng build` para compilação e empacotamento de produção)
  - **Testes Frontend:** `npm test -- --watch=false --browsers=ChromeHeadless` (testes unitários Angular Jasmine/Karma)
  - **Testes Backend:** `python manage.py test condominio` (suíte de testes automatizados do Django)
