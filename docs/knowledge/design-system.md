# Padrões Visuais e Design System

## 1. Paleta de Cores e Tokens CSS (Linear / Stripe SaaS Refined)
- **Marca e Estrutura Dark:**
  - Primária Marca: `#0f172a` (`--color-brand-primary`)
  - Superfície Marca: `#1e293b` (`--color-brand-surface`)
- **Acento Primário (Ações):**
  - Primária: `#2563eb` (`--color-primary`)
  - Hover: `#1d4ed8` (`--color-primary-hover`)
  - Fundo Sutil: `#eff6ff` (`--color-primary-light`)
  - Borda Foco/Ativa: `#bfdbfe` (`--color-primary-border`) / `#3b82f6` (`--border-focus`)
- **Canvas e Superfícies (Regra 60-30-10):**
  - Fundo de Página/Canvas: `#f8fafc` (`--bg-canvas`, `--bg-page`)
  - Cards e Superfícies: `#ffffff` (`--bg-surface`, `--bg-card`)
  - Superfície Sutil: `#f8fafc` (`--bg-surface-subtle`)
- **Neutros e Tipografia:**
  - Texto Principal: `#0f172a` (`--text-primary`, Slate-900)
  - Texto Secundário: `#64748b` (`--text-secondary`, Slate-500)
  - Texto Claro / Muted: `#94a3b8` (`--text-light`)
- **Bordas (Bordas Finas 1px):**
  - Sutil: `#e2e8f0` (`--border-subtle`, Slate-200)
  - Forte: `#cbd5e1` (`--border-strong`, Slate-300)
- **Estados Semânticos:**
  - Sucesso: `#059669` (fundo: `#ecfdf5`, borda: `#a7f3d0`)
  - Alerta: `#d97706` (fundo: `#fffbeb`, borda: `#fde68a`)
  - Erro / Perigo: `#dc2626` (fundo: `#fef2f2`, borda: `#fecaca`)
  - Info: `#0284c7` (fundo: `#f0f9ff`, borda: `#bae6fd`)

---

## 2. Tipografia
- **Font Families:** `'Inter'`, `'Plus Jakarta Sans'`, sans-serif (`--font-main`)
- **Hierarquia:**
  - Base Body: 13px, line-height 1.5, regular (400)
  - H1: 20px, font-weight 600, letter-spacing -0.02em, line-height 28px
  - H2: 15px, font-weight 500, line-height 22px
  - H3 / H4 / H5: 14px, font-weight 500, line-height 20px
  - Texto Secundário / Descrições: 13px, font-weight 400 (`--text-secondary`)

---

## 3. Biblioteca de Ícones
- **Padrão:** Google Material Icons (`<mat-icon>` font ligature).
- **Ícones Específicos:** SVG inline vetoriais para HUDs interativos (viewfinder, anel circular de countdown do Totem).

---

## 4. Espaçamentos e Grid
- **Grid de Múltiplos de 4px:**
  - `--space-1`: 4px | `--space-2`: 8px | `--space-3`: 12px
  - `--space-4`: 16px | `--space-5`: 20px | `--space-6`: 24px
  - `--space-8`: 32px | `--space-12`: 48px

---

## 5. Raios de Borda (Border Radius) e Sombras
- **Raios de Borda Rígidos:**
  - Cards e Painéis: 10px a 12px (`--radius-card: 10px`, `--radius-xl: 12px`)
  - Botões e Inputs: 6px (`--radius-sm: 6px`, `--radius-md: 6px`)
  - Badges e Avatares: 9999px (`--radius-full`)
  - *Regra:* Nunca usar formato pílula em botões ou campos de formulário.
- **Sombras:**
  - Sombras micro combinadas com borda de 1px: `--shadow-2xs`, `--shadow-xs` (`0 1px 2px 0 rgb(15 23 42 / 0.04)`).

---

## 6. Regras Obrigatórias de Interface (UI/UX)
- **Layout Limpo e Denso:** Estética minimalista estilo SaaS refinado (Linear / Stripe).
- **Bordas Sutis:** Divisórias e cards com borda sutil de 1px (`#e2e8f0`). Evitar sombras pesadas ou brilhantes.
- **Hierarquia Visual Clara:** Destaque através de contraste neutro (Slate-900 vs Slate-500), sem sobrecarregar com cores.
- **Botões Compactos (Proibido Botões Gigantes):**
  - Altura padrão de botões: entre 32px e 36px.
  - Padding horizontal: 12px a 14px.
- **Evitar Excesso de Negrito:**
  - Uso predominante de `font-weight: 500` (médio) para botões, tabs e títulos intermediários.
  - Reservar `font-weight: 600` estritamente para títulos principais (H1) e dados numéricos importantes (`tabular-nums`).
- **Acessibilidade:**
  - Touch target mínimo para mobile: 44x44px (`.touch-target`).
  - Anel de foco explícito para teclado: `0 0 0 1px rgba(37, 99, 235, 0.5)` (`.focus-ring`).
