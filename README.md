<div align="center">

# 🏢 CondoFlow
### Plataforma SaaS de Gestão Condominial & Portaria Autônoma com IA
**Desenvolvida com Engenharia Agêntica (AI Tech Team), Engenharia de Contexto, Spec-Driven Development (SDD) e RAG**

[![CI](https://github.com/PetBr1995/condoflow/actions/workflows/ci.yml/badge.svg)](https://github.com/PetBr1995/condoflow/actions/workflows/ci.yml)
[![Angular](https://img.shields.io/badge/Angular-18.2-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.io/)
[![Django](https://img.shields.io/badge/Django-5.0+-092E20?style=for-the-badge&logo=django&logoColor=white)](https://www.djangoproject.com/)
[![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![OpenCV](https://img.shields.io/badge/OpenCV-Deep%20Learning-5C3EE8?style=for-the-badge&logo=opencv&logoColor=white)](https://opencv.org/)
[![Capacitor](https://img.shields.io/badge/Capacitor-Mobile%20Ready-119EFF?style=for-the-badge&logo=capacitor&logoColor=white)](https://capacitorjs.com/)
[![Context Engineering](https://img.shields.io/badge/Context%20Engineering-Token%20Optimized-f59e0b?style=for-the-badge)](docs/knowledge/)
[![SDD](https://img.shields.io/badge/Methodology-SDD%20%2B%20RAG-10b981?style=for-the-badge)](docs/knowledge/)

<p align="center">
  <b>Solução completa de portaria autônoma biométrica e governança predial em tempo real, combinando Deep Learning local com arquitetura corporativa moderna.</b>
</p>

---

</div>


🌐 **Demo ao vivo / Live demo:** [https://condoflow-frontend-7e4z.onrender.com](https://condoflow-frontend-7e4z.onrender.com)

![CondoFlow Demo](docs/condoflow-demo.gif)

## 📸 Telas do Sistema

| Dashboard Operacional | Portaria & Biometria Facial (OpenCV) |
| :---: | :---: |
| ![Dashboard Operacional](docs/condoflow-dashboard.png) | ![Portaria & Biometria Facial](docs/condoflow-portaria.png) |
| **Reservas de Áreas Comuns** | **Votações & Assembleia Ágil** |
| ![Reservas de Áreas Comuns](docs/condoflow-reservas.png) | ![Votações & Assembleia Ágil](docs/condoflow-votacoes.png) |


## 📌 Sumário Executivo

O **CondoFlow** é um ecossistema SaaS *multi-tenant* de alta disponibilidade voltado para a modernização da gestão e segurança condominial. A plataforma integra uma **Landing Page Comercial interativa**, um **Totem de Portaria Autônomo** com reconhecimento facial por redes neurais profundas (executadas localmente via ONNX), aplicativo do morador responsivo e empacotável para Android/iOS via Capacitor, além de um painel administrativo completo para síndicos e administradoras com identidade visual unificada.

Todo o ciclo de vida deste projeto foi concebido e acelerado através de **Engenharia de Software Agêntica**, utilizando agentes autônomos especializados atuando como um time técnico disciplinado sob os rigores do **Spec-Driven Development (SDD)** e recuperação de conhecimento com **RAG**.

---

## 🤖 Engenharia Agêntica, SDD, RAG & Engenharia de Contexto

Este repositório serve como referência de como utilizar **Modelos de Linguagem e Agentes Autônomos como uma Equipe de Engenharia Real**, eliminando desenvolvimento improvisado e assegurando código limpo, testável e estritamente tipado através de rigorosa **Engenharia de Contexto**.

```mermaid
flowchart TD
    subgraph RAG ["📚 RAG & Context Base (docs/knowledge/)"]
        RN["regras-negocio.md<br/>Regras de Domínio e Permissões"]
        DS["design-system.md<br/>Tokens CSS e Diretrizes Visuais"]
        CA["contratos-api.md<br/>Contratos REST, Auth e Schemas"]
    end

    subgraph Agents ["🤖 AI Agents Team (Hierarquia de Papéis)"]
        PO["Product Owner Agent<br/>Requisitos e User Stories"]
        TL["Tech Lead Agent<br/>Arquitetura e Contratos de API"]
        UX["UI/UX Designer Agent<br/>Wireframes e Tokens Visuais"]
        DEV["Developer Agent<br/>Implementação, Tipagem e Testes"]
    end

    subgraph SDD ["📐 Spec-Driven Development (Dois Ritmos)"]
        M1["Modo Completo (Novas Features)<br/>specs/id-feature/ (01-po, 02-ui, 03-tech)"]
        M2["Modo Direto (Bugs e Otimizações)<br/>Tech-Lead + Dev direto com validação estrita"]
    end

    RAG --> Agents
    Agents --> SDD
    SDD --> CODE["💻 Código de Produção (Angular 18 + Django 5)"]
```

### 1. Papéis Especializados da Equipe de IA
- **Product Owner (PO):** Define épicos, histórias de usuário, fluxos de jornada e critérios de aceitação rigorosos.
- **Tech Lead:** Modela a arquitetura de dados, contratos REST, estratégias de multi-tenancy e validações de segurança.
- **UI/UX Designer:** Garante fidelidade ao Design System (estilo SaaS refinado Linear/Stripe), acessibilidade WCAG e ergonomia de totem.
- **Developer (Dev):** Implementa os componentes Standalone, services RxJS reativos, serializers Django e suítes de testes unitários.

### 2. Spec-Driven Development (SDD) & Governança
- **Modo Completo:** Novas funcionalidades ou módulos críticos exigem a elaboração de especificações em `specs/<id-feature>/` contendo `01-spec-po.md`, `02-design-ui.md` e `03-plan-tech.md` antes de qualquer alteração no código.
- **Modo Direto:** Correções pontuais e refinamentos de performance seguem diretamente para plano técnico e validação estrita sem burocracia desnecessária.

### 3. Engenharia de Contexto (Context Engineering) & Otimização de Tokens
A performance e a assertividade dos agentes decorrem diretamente da **curadoria e governança do contexto injetado**:
- **Otimização da Janela de Contexto (`.geminiignore`):** Expurgou-se sistematicamente ruídos de alta densidade (árvores de `node_modules/`, `dist/`, `.angular/`, ambientes virtuais `venv/`, caches `__pycache__/`, lockfiles extensos e binários de pesos de IA `*.onnx` de 38MB). Isso garante 100% da capacidade de atenção do modelo alocada estritamente no código e na lógica do sistema.
- **Arquitetura de Contexto em Três Camadas (Layered Context):**
  1. *Camada Estrutural (Invariantes):* Regras arquiteturais fixas, convenções de pasta e scripts obrigatórios (`.agents/rules/arquitetura.md` e `sdd-workflow.md`).
  2. *Camada de Domínio (RAG Leve / Single Source of Truth):* Base viva de conhecimento contendo regras de negócio, design tokens de UI e contratos de API (`docs/knowledge/`).
  3. *Camada Operacional (Sob Demanda):* Especificações dinâmicas por feature (`specs/`) e arquivos de código ativos na tarefa.
- **Ancoragem Semântica (Grounding) Anti-Alucinação:** Os agentes operam ancorados em contratos pré-definidos de API (rotas, payloads e status codes) e tokens visuais pré-estabelecidos, eliminando criação de endpoints fantasmas ou quebras de integração entre o frontend Angular e o backend Django.

---

## 👁️ Pipeline de Visão Computacional & Deep Learning

Diferente de soluções convencionais que dependem de APIs externas pagas e com latência de rede, o **CondoFlow executa inferência biométrica de alta precisão 100% no backend local**:

```mermaid
sequenceDiagram
    autonumber
    actor Morador as 👤 Morador / Visitante
    participant Totem as 🖥️ Totem de Acesso (Angular HUD)
    participant API as 🛡️ API Portaria (Django)
    participant YuNet as 🧠 YuNet CNN (Detecção & Alinhamento)
    participant SFace as 🧬 SFace (Extrator de Embeddings 128D)
    participant DB as 🗄️ Base de Biometrias

    Morador->>Totem: Enquadra o rosto na câmera
    Totem->>Totem: Dispara anel de contagem regressiva (2s de estabilização)
    Totem->>API: POST /api/portaria/identificar-face/ (Base64 JPEG)
    API->>YuNet: Detecta face e alinha 5 marcos (olhos, nariz, boca)
    YuNet-->>API: Bounding box e matriz alinhada
    API->>SFace: Extrai vetor numérico normalizado de 128 dimensões
    SFace-->>API: Embedding facial 128D
    API->>DB: Calcula Cosseno de Similaridade contra faces ativas
    alt Similaridade >= 0.50 (Calibrado)
        API->>DB: Registra Log de Acesso (status: autorizado)
        API-->>Totem: 200 OK (status: autorizado, nome, unidade, score)
        Totem-->>Morador: HUD Esmeralda + Liberação de Catraca
    else Similaridade < 0.50 ou não detectado
        API->>DB: Registra Tentativa com foto (status: negado)
        API-->>Totem: 200 OK (status: negado, motivo)
        Totem-->>Morador: HUD Carmim + Instrução de Suporte
    end
```

### Destaques Técnicos da Biometria:
- **Detecção & Alinhamento CNN (YuNet):** Modelo convolucional leve (232 KB) capaz de detectar faces mesmo com rotações de até 45° e variações de luminosidade.
- **Vetorização Facial (SFace):** Topologia MobileFaceNet/ResNet treinada para gerar representações densas em espaço euclidiano (128D).
- **Eliminação de Falsos Positivos:** Limiar mínimo calibrado em `0.50` (50% de similaridade angular de cosseno), garantindo que parentes próximos ou indivíduos semelhantes sem cadastro sejam rigorosamente bloqueados.
- **Mitigação de Motion Blur:** O Totem frontend conta com anel dinâmico SVG de contagem regressiva (2 segundos) no escaneamento manual, forçando foco postural e estabilização de cena antes do envio do frame.

---

## 🏛️ Arquitetura do Sistema

```
condoflow/
├── backend/                              # Backend Django REST Framework (Python 3.12)
│   ├── core/                             # Configurações globais, JWT e roteamento raiz
│   ├── condominio/                       # Aplicação central de domínio condominial
│   │   ├── models.py                     # Entidades Multi-Tenancy (Condominio, Usuario, Acesso, etc.)
│   │   ├── views.py                      # ViewSets REST e endpoints da Portaria
│   │   ├── serializers.py                # Serializadores com validação defensiva
│   │   ├── permissions.py                # RBAC (IsSindico, Morador, Portaria)
│   │   ├── facial_engine.py              # Motor biométrico com YuNet e SFace ONNX
│   │   ├── tests.py                      # Suíte de testes automatizados de integração
│   │   └── models_weights/               # Pesos das Redes Neurais (YuNet CNN + SFace)
│   ├── requirements.txt                  # Dependências Python fixadas
│   └── manage.py
│
├── frontend/                             # Frontend SPA Angular 18 & Mobile Capacitor
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/               # Navbar, Command Palette (Ctrl+K), Modais
│   │   │   ├── guards/                   # AuthGuard e RedirectAuthenticatedGuard
│   │   │   ├── interceptors/             # Injeção automática de JWT Bearer Token
│   │   │   ├── pages/                    # Landing Page, Dashboard, Acessos, Encomendas, Reservas, Chamados, Avisos, Documentos, Enquetes
│   │   │   └── services/                 # Camada de comunicação HTTP reativa com RxJS
│   │   ├── styles.css                    # Design System global (Paleta CondoFlow, botões, tokens)
│   │   └── index.html
│   ├── capacitor.config.json             # Configuração para empacotamento nativo Android
│   └── package.json                      # Scripts de build, test e lint estrito
│
├── .agents/                              # Governança de Agentes de IA
│   └── rules/
│       ├── arquitetura.md                # Mapa técnico real e scripts de validação
│       └── sdd-workflow.md               # Regras dos dois ritmos de desenvolvimento
│
├── docs/
│   └── knowledge/                        # RAG Local (Base de Conhecimento Rápida)
│       ├── regras-negocio.md             # Regras de isolamento, permissões e fluxos
│       ├── design-system.md              # Tokens de interface, tipografia e acessibilidade
│       └── contratos-api.md              # Endpoints, contratos JSON e códigos de erro
│
├── docker-compose.yml                    # Orquestração local via Docker (Backend + Frontend)
├── render.yaml                           # Infraestrutura como código para deploy no Render
├── DEPLOY_GUIDE.md                       # Guia passo a passo de publicação em produção
├── DESIGN_SYSTEM.md                      # Documentação oficial de tokens e diretrizes de UI
├── UI_DESIGN_GUIDELINES.md               # Regras visuais e padrões de componentes
├── .env.example                          # Modelo de variáveis de ambiente
└── .geminiignore                         # Regras de economia de contexto e tokens
```

---

## ⚡ Principais Módulos do Produto

| Módulo | Descrição | Tecnologias Chave |
| :--- | :--- | :--- |
| **Landing Page Comercial** | Página de apresentação de alta conversão com Hero 3D biométrico, Simulador Interativo da Portaria, Slider horizontal com Grab/Drag e Micro-UIs, alternância rítmica Dark/Light (Editorial Tech Grid + Magic Card) e Scroll Reveal 60fps. | Angular Standalone, IntersectionObserver, SVG Border Beam, CSS GPU Motion |
| **Portaria & Totem Inteligente** | Leitura facial em tempo real com HUD visual, detecção de rostos, histórico auditável com fotos e liberação automática. | OpenCV, YuNet, SFace, Angular HUD, Canvas API |
| **Dashboard Analítico** | Visão executiva consolidada para síndicos com indicadores operacionais e gráficos interativos de chamados e acessos. | Chart.js, Angular Signals/RxJS |
| **Multi-Tenancy Comercial** | Suporte a múltiplos condomínios independentes com planos comercializáveis (*Essencial, Pro Facial, Enterprise*). | Django Multi-Tenancy, Unique Slugs |
| **Gestão de Encomendas** | Cadastro rápido de entregas na portaria (Mercado Livre, Amazon, Correios, Shopee), código de retirada e baixa com protocolo. | Django REST, Angular Reactive Forms |
| **Reservas Anti-Conflito** | Agendamento de áreas comuns (churrasqueiras, salões) por turnos com validação rígida de sobreposição de horários e bloqueio administrativo. | Django QuerySets, Validação de Conflito |
| **Chamados de Manutenção** | Abertura de ocorrências com fotos anexadas, acompanhamento de status em tempo real e histórico para prestação de contas. | Django Media Storage, Angular Material |
| **Mural de Avisos & Documentos** | Publicação de comunicados oficiais com confirmação de leitura e repositório centralizado de atas, regimentos e PDFs. | Django FileField, RBAC |
| **Controle de Visitantes** | Geração de pré-autorizações com códigos de acesso únicos prefixados (`CF-XXXXXX`), link de selfie e validade temporal. | Django Signals, Tokens Alfanuméricos |
| **Assembleias & Enquetes** | Votações digitais democráticas auditáveis com validação de voto único por unidade habitacional. | Restrições `unique_together`, RxJS |
| **Command Palette (`Ctrl+K`)** | Navegação rápida por teclado em todo o painel SaaS para máxima produtividade da equipe de gestão e portaria. | Angular HostListener, RxJS |

---

## 🧪 Padrões de Código e Qualidade

O projeto impõe validações automatizadas antes de qualquer entrega:

- **TypeScript Estrito:** Proibição de tipos genéricos `any`, tipagem rigorosa para todas as respostas HTTP e interfaces de componentes.
- **Linting de Tipos:** Executado via `npm run lint` (`tsc --noEmit`).
- **Build de Produção Angular:** `npm run build` (`ng build`) com zero avisos de depreciação ou tags órfãs.
- **Suíte de Testes do Backend:** `python manage.py test condominio` com cobertura de fluxos de login, permissões, reservas e persistência biométrica.

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
- **Node.js** (v18 ou superior) e **npm**
- **Python** (v3.11 ou v3.12)
- Câmera/Webcam funcional (para testes do Totem Biométrico)

### 1. Inicializando o Backend (Django)
```bash
cd backend
python -m venv venv

# Ativação no Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# No Linux/Mac:
# source venv/bin/activate

pip install -r requirements.txt
python manage.py migrate
python manage.py test condominio  # Validação dos testes
python manage.py runserver 0.0.0.0:8000
```
> O backend estará disponível em `http://127.0.0.1:8000/api/`.

### 2. Inicializando o Frontend (Angular 18)
```bash
cd frontend
npm install
npm run lint    # Checagem estrita de tipagem
npm run build   # Validação do build de produção
npm start       # Inicia o servidor de desenvolvimento
```
> O frontend estará disponível em `http://localhost:4200/`.

### 3. Execução via Docker & Deploy em Produção
Se preferir subir o ambiente completo com Docker:
```bash
cp .env.example .env
docker-compose up --build
```
Para publicar em produção (Render + Frontend SPA), consulte o guia completo em [DEPLOY_GUIDE.md](DEPLOY_GUIDE.md) e o manifesto [render.yaml](render.yaml). Para detalhes do Design System e padrões visuais, consulte [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

---

## 👥 Contas de Acesso para Testes

O banco de dados de desenvolvimento possui credenciais configuradas para teste imediato de todos os perfis:

| Perfil | Condomínio Vinculado | CPF (Login) | Senha | Acesso / Permissão |
| :--- | :--- | :--- | :--- | :--- |
| **SuperAdmin** | Gestão SaaS Global | `99999999999` | `admin123` | Painel Django Admin e Métricas Globais |
| **Síndico** | Residencial Flores de Manaus | `00000000000` | `admin123` | Gestão Total, Aprovação de Reservas, Moradores |
| **Síndico 2** | Condomínio Parque do Sol | `11111111111` | `admin123` | Isolamento Multi-Tenancy (outro condomínio) |

---

## 👨‍💻 Autor & Contato

Projeto desenvolvido e arquitetado por **Peterson Brito**.

- **GitHub:** [@PetBr1995](https://github.com/PetBr1995)
- **Repositório do Projeto:** [github.com/PetBr1995/condoflow](https://github.com/PetBr1995/condoflow)

---

<div align="center">
  <sub>Construído com excelência técnica, Inteligência Artificial de ponta e metodologia ágil orientada a especificações.</sub>
</div>
