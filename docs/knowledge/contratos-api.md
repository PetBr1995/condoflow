# Contratos de API e Banco de Dados

## 1. URL Base e Ambientes
- **Ambiente de Desenvolvimento Web:** `http://127.0.0.1:8000/api/`
- **Ambiente Mobile APK (Capacitor):** `http://192.168.1.2:8000/api/` (configurável via `localStorage: condoflow_api_url`)
- **Ambiente de Produção:** `https://condoflow-backend-26n4.onrender.com/api/`

---

## 2. Headers e Autenticação
- **Headers Padrão de Envio:**
  ```http
  Content-Type: application/json
  Accept: application/json
  Authorization: Bearer <access_token>
  ```
  *(O header de autorização é injetado automaticamente pelo `auth.interceptor.ts` em rotas privadas).*

---

## 3. Endpoints de Autenticação (SimpleJWT)

### 3.1 Login (`POST /api/token/`)
- **Payload Request:**
  ```json
  {
    "username": "123.456.789-00",
    "password": "senha_do_usuario"
  }
  ```
- **Payload Response (200 OK):**
  ```json
  {
    "access": "eyJhbGciOi...",
    "refresh": "eyJhbGciOi..."
  }
  ```
- **Claims Decodificados do Token (`access`):**
  - `user_id`: ID do usuário
  - `nome`: Nome completo
  - `cpf`: CPF formatado
  - `is_sindico`: `true` | `false`
  - `condominio_id`: ID do condomínio
  - `condominio_nome`: Nome do condomínio
  - `unidade`: Bloco e apartamento (ex: "Bloco A - Apto 302")
  - `exp`: Timestamp Unix de expiração

### 3.2 Renovação de Token (`POST /api/token/refresh/`)
- **Payload Request:** `{ "refresh": "<refresh_token>" }`
- **Payload Response:** `{ "access": "<novo_access_token>" }`

---

## 4. Formato Padrão de Resposta e Erro (Django REST Framework)
- **Sucesso (200 / 201):** JSON do recurso ou lista paginada (`count`, `next`, `previous`, `results`).
- **Erro de Validação (400 Bad Request):**
  ```json
  {
    "campo_especifico": ["Mensagem detalhada do erro de validação."]
  }
  ```
- **Não Autenticado (401 Unauthorized):**
  ```json
  {
    "detail": "As credenciais de autenticação não foram fornecidas."
  }
  ```
- **Acesso Negado / Permissão Insuficiente (403 Forbidden):**
  ```json
  {
    "detail": "Apenas o síndico ou administradores têm permissão para acessar este recurso."
  }
  ```

---

## 5. Principais Endpoints de Domínio e Payloads

### 5.1 Portaria e Reconhecimento Facial
- **Identificação Facial (`POST /api/portaria/identificar-face/`):**
  - Request:
    ```json
    {
      "imagem": "data:image/jpeg;base64,/9j/4AAQSkZJRg..."
    }
    ```
  - Response Autorizado (200 OK):
    ```json
    {
      "status": "autorizado",
      "nome": "Carlos Drummond",
      "tipo": "morador",
      "unidade": "Bloco B - Apto 104",
      "similaridade": 0.894,
      "mensagem": "Acesso autorizado com sucesso."
    }
    ```
  - Response Negado (200 OK):
    ```json
    {
      "status": "negado",
      "nome": "Face Não Reconhecida",
      "motivo": "Rosto não compatível com o cadastro ou não detectado",
      "similaridade": 0.210
    }
    ```
- **Cadastro de Biometria Facial (`POST /api/biometrias/`):**
  - Request:
    ```json
    {
      "usuario": 4,
      "foto_base64": "data:image/jpeg;base64,...",
      "tipo_pessoa": "morador"
    }
    ```

### 5.2 Módulos Operacionais
- **Dashboard Gerencial (`GET /api/dashboard/`):**
  - Retorna métricas agregadas: `total_moradores`, `encomendas_pendentes`, `chamados_abertos`, `acessos_hoje`.
- **Encomendas (`GET/POST /api/encomendas/`):**
  - Request POST:
    ```json
    {
      "morador": 2,
      "codigo_rastreio": "BR123456789",
      "descricao": "Pacote Mercado Livre"
    }
    ```
- **Reservas (`GET/POST /api/reservas/`):**
  - Request POST:
    ```json
    {
      "area_comum": 1,
      "data_reserva": "2026-12-15",
      "periodo": "noite"
    }
    ```

---

## 6. Endpoints em Aberto / Futuros
- **Integração de Catracas Físicas (Hardware Controller):** `[A definir]`
- **Módulo Financeiro e Boletos Bancários:** `[A definir]`
