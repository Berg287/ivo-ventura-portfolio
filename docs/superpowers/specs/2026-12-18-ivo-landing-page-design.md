# Design Spec: Landing Page & Portfólio — Ivo Ventura (`@ivodomkt`)

**Data:** 2026-12-18  
**Escopo:** Projeto completo (Landing Page + Portfólio + Vitrine para a empresa desenvolvedora)  
**Público-alvo:** Contratantes de eventos (festas e corporativos), marcas e empresas em Salvador-BA e região, além de potenciais clientes da empresa desenvolvedora que verão o projeto como case de portfólio.

---

## 1. Intenção & Porquê
Criar uma landing page de alto impacto visual e simplicidade cirúrgica para **Ivo Ventura (`@ivodomkt`)** — videomaker, editor de vídeo e fotógrafo em Salvador-BA — que cumpra dois objetivos simultâneos:
1. **Converter clientes para o Ivo** nos seus 3 serviços principais (Edição de Vídeo, Cobertura de Eventos e Fotografia Profissional), transmitindo confiança, ritmo cinematográfico e quem é o profissional por trás da câmera.
2. **Servir como peça de portfólio da empresa desenvolvedora**, demonstrando nível de acabamento *design-engineered* (Emil Kowalski + Design Taste / Awwwards) sem roubar o foco da conversão do Ivo.

---

## 2. Objetivos, Não-Objetivos e Anti-Objetivos
- **Objetivos:**
  - Apresentar o Ivo como profissional (imagem real + trajetória de 4 anos + Publicidade e Propaganda em Salvador-BA).
  - Exibir os 3 serviços com clareza e sem jargão.
  - Dar destaque imersivo aos trabalhos reais (vídeos/Reels, eventos e fotografia) com visualização em modal/lightbox sem sair da página.
  - Direcionar interessados para orçamento rápido no **WhatsApp** com mensagem pré-preenchida por serviço.
  - Assinatura discreta e elegante da empresa desenvolvedora no rodapé.
- **Não-Objetivos:**
  - Backend, CMS ou painel administrativo (conteúdo do portfólio estruturado em arquivo de dados limpo e fácil de atualizar).
  - Loja virtual, agendamento com pagamento ou formulário longo multi-etapas.
- **Anti-Objetivos (o que faria o projeto falhar):**
  - Efeitos 3D abstratos/genéricos (anéis, prismas flutuantes) desconectados de fotografia e vídeo.
  - Preloader genérico de porcentagem (`00 → 100%`).
  - Poluição visual: *marquee* gritante, cursor gigante com texto, legendas longas embaixo de cada foto ou *fade-in* repetitivo em todos os cards.
  - Foco em "retratos editoriais" (explicitamente removido pelo cliente).

---

## 3. Abordagens Consideradas
1. **Caminho A — Cena 3D em Camadas no Hero + Seção "Sobre o Ivo" (Escolhida):**  
   Intro curta de 1s estilo enquadramento/obturador de cinema abrindo para um Hero em tela cheia com profundidade 3D multi-camadas reativa ao mouse (sujeito/câmera + atmosfera de evento ao fundo), seguida por faixa solar quente com os 3 serviços, seção dedicada para **conhecer o profissional (foto + história do Ivo)**, portfólio filtrável limpo com modal e CTA direto pro WhatsApp.
   - *Por que foi escolhida:* Une o impacto cinematográfico do Hero em profundidade 3D com a humanização e simplicidade pedidas pelo usuário.
2. **Caminho B — Hero Retrato + Mesa de Luz / Galeria 3D Horizontal:**  
   Hero dividido com retrato estático e palco 3D em perspectiva logo abaixo. Descartado como estrutura principal porque o usuário preferiu a força do Hero do Caminho A, mantendo o cuidado de dar espaço real para conhecer o profissional.
3. **Cinema Dark + Showreel Abstrato (V1/V2):**  
   Descartado por usar 3D genérico (torus/partículas) e excesso de ruído visual sem mostrar o profissional.

---

## 4. Arquitetura Visual, Conteúdo e Interações

### Stack & Estrutura (Decisão do Builder)
- **Stack:** Vite + React + TypeScript (ou HTML/CSS/JS modular limpo — sem dependências pesadas desnecessárias; CSS puro com custom properties e Web Animations/transitions para máxima performance off-main-thread). *Nota: React + Vite facilita componentização limpa para portfólio da agência e manutenção dos dados do portfólio em `src/data/portfolio.ts`.*
- **Paleta:**
  - Fundo principal escuro: `#09090A` (superfície `#121214`, texto `#F4F0E8`)
  - Faixa editorial solar (Serviços / Sobre): `#F4F0E8` (texto `#0D0D0F`, secundário `#54514C`)
  - Acento único: Âmbar quente `#E5A93C` (sem roxo/neon)
- **Tipografia:** `Instrument Serif` (títulos display com itálico em âmbar) + `Plus Jakarta Sans` (corpo e UI) + `JetBrains Mono` (metadados técnicos curtos: `SALVADOR—BA`, `01`, `4K`).

### Seções da Página (1 seção por tela, margens alinhadas)
1. **Intro (1s, sem porcentagem):** Cortina dupla em `clip-path` com `Ivo Ventura — Salvador, Bahia` abrindo suavemente (`cubic-bezier(0.77, 0, 0.175, 1)`). Respeita `prefers-reduced-motion`.
2. **Hero (Caminho A — Profundidade 3D):**
   - Fundo com camadas em parallax 3D real (`translate3d` suave ao mover o mouse em desktop) combinando imagem do videomaker/câmera em primeiro plano e atmosfera de evento ao fundo.
   - H1 editorial curto + subtítulo + CTA único (`Pedir orçamento no WhatsApp →`).
3. **Os 3 Serviços (Faixa Solar `#F4F0E8`):**
   - `01` **Edição de Vídeo** — Cortes dinâmicos, Reels, *aftermovies* e tratamento de cor.
   - `02` **Cobertura de Eventos** — Festas e eventos corporativos em Salvador e região.
   - `03` **Fotografia Profissional** — Cobertura de eventos e fotografia comercial para marcas (sem retratos editoriais).
4. **Conhecer o Profissional ("Sobre o Ivo"):**
   - Layout assimétrico limpo com **foto real do Ivo**, sua trajetória (4 anos de mercado, formação em Publicidade e Propaganda em Salvador-BA, atuação como videomaker, editor e fotógrafo — do mobile ágil à direção de campanhas) e link discreto para `@ivodomkt`.
5. **Portfólio Selecionado (Fundo Escuro `#09090A`):**
   - Abas de filtro (`Todos`, `Edição de Vídeo`, `Festas & Corporativos`, `Fotografia`) com transição tátil.
   - Grid limpo sem legendas poluindo embaixo das imagens; hover desktop (`hover: hover`) com zoom `1.03` dentro da moldura.
   - Clique abre **Modal/Lightbox** (`scale(0.95) → 1`, `opacity`, fechamento por `Esc` ou clique fora) pronto para vídeo (`<video>` / embed) ou foto em alta resolução.
   - Slots pré-estruturados com os cases reais do `@ivodomkt` (Campanha DASI, Aftermovie Festa, Garagem SSA, Evento Corporativo, Salvador é História, Minilab) usando imagens/vídeos reais ou stand-ins marcados para substituição pelos arquivos originais do Ivo.
6. **Fechamento & CTA WhatsApp + Rodapé da Empresa:**
   - Seção final direta para escolher o serviço ou chamar no WhatsApp com mensagem pré-preenchida.
   - Rodapé em 1 linha: `© 2026 Ivo Ventura (@ivodomkt) — Salvador, BA` à esquerda e `Desenvolvido por [Sua Empresa]` (com link e sublinhado animado) à direita.

### Regras de Movimento & Acessibilidade (`emil-design-eng`)
- Botões e tabs com `transform: scale(0.97)` no `:active` e `cubic-bezier(0.23, 1, 0.32, 1)` (160–220ms).
- Apenas animar `transform`, `opacity` e `clip-path`.
- `@media (hover: hover) and (pointer: fine)` para estados de hover.
- `@media (prefers-reduced-motion: reduce)` desativa parallax 3D e movimentos de cortina.

### Decisões do Builder (Resiliência de Mídia)
- **Hero 3D:** Suporta camada frontal (PNG recortado) + fundo separado com `translate3d`, e faz fallback automático para mídia única com perspectiva 3D suave se apenas uma foto/vídeo inteiro for configurado.
- **Vídeos:** `<video>` MP4/WebM direto com `poster` (sem iframes pesados por padrão), com suporte opcional a URL externa no schema.
- **Proporções & Galeria:** Cada item em `portfolio.ts` define seu próprio `aspectRatio` (`9/16`, `4/5`, `16/9`) e aceita mídia única ou array de fotos (com navegação anterior/próximo no Lightbox).

---

## 5. Pendências para Dados Reais do Cliente (Preenchimento / Troca Fácil)
- **Nome e link da empresa desenvolvedora** (atualmente `[Sua Empresa]`).
- **Número de WhatsApp do Ivo** para os links `wa.me/...`.
- **Arquivos originais do Ivo** (foto dele para a seção Sobre + vídeos/fotos em alta resolução dos cases do `@ivodomkt`), que ficarão centralizados em um único arquivo de configuração/dados para troca imediata.
