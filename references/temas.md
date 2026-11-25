<!-- Parte da skill regreen-design. Índice e regras essenciais em ../SKILL.md -->
# Temas por produto

Os produtos da re.green **não devem ficar iguais**, mas também não podem perder consistência. A skill resolve isso em duas camadas:

| Camada | O que contém | Varia por produto? |
|---|---|---|
| **Núcleo** | Acessibilidade e contraste, cores de status, escala de tipo e espaçamento, formatos pt-BR, densidade e "exceção primeiro", comportamento de componentes, rolagem, movimento, logotipo, checklist e "Não faça" | **Nunca.** É o que impede anti-padrões |
| **Expressão** | Espécie (identidade gráfica), cor de tema, superfície, sidebar, forma, fonte, login (elementos ou foto) | **Sim**, escolhida por produto entre opções já aprovadas |

A combinação das escolhas de expressão é a **receita** do produto. Ela fica gravada no projeto e no registro abaixo, para que dois produtos não fiquem iguais.

## 1. Entrevista obrigatória (instruções para a IA)

**Antes de construir ou redesenhar a interface de um produto, verifique se o projeto tem o arquivo `regreen.tema.json` na raiz.**

- **Existe:** leia, aplique e **não pergunte de novo** (a não ser que a pessoa peça para mudar o tema).
- **Não existe:** **pare e pergunte** antes de escrever qualquer tela. Faça as perguntas abaixo **numa única mensagem**, numeradas, com as opções e a sua recomendação em cada uma. Espere a resposta. Não invente a receita nem siga com "valores padrão" sem a pessoa responder.

> Exceção: correção pontual (um bug, um texto, um campo) em tela que já existe não exige entrevista; use os valores padrão e sugira criar a receita no fim.

### Perguntas (copie e adapte o texto)

1. **Produto** — Qual o nome do produto e, em uma linha, quem usa e para quê?
2. **Tamanho** — Será uma tela só ou várias telas/módulos? *(uma tela → barra do topo, sem sidebar; várias → sidebar)*
3. **Tela principal** — A pessoa abre o produto para **agir** (quadro, lista de trabalho, formulário) ou para **acompanhar** (painel, visão geral)? *(define se há big numbers)*
4. **Espécie** — Qual espécie será a identidade do produto? Pau-brasil · Samambaiaçu · Orquídea · Trepadeiras · Folha em chevron. *(aparece como padrão no login, nos estados vazios e no ícone do app; informe quais já estão em uso no registro e recomende uma livre)*
5. **Cor de tema** — Verde das Mudas · Azul Nascente · Roxo Ipê · Laranja Mico Leão. *(recomende uma que não esteja em uso por produto parecido)*
6. **Superfície** — Verde-gelo (padrão, mais neutro) · Creme/Branco Solar (mais quente) · Branco (mais clínico, bom para muita tabela)?
7. **Sidebar** *(só se houver várias telas)* — Clara (padrão) · Verde Mata · Cor do tema suave · Cor do tema forte? **Confira a matriz da §3.6 antes de responder: se a combinação com a cor de tema e a superfície tiver aviso, diga o porquê e ofereça a alternativa; se for bloqueada, não aceite.**
8. **Forma** — Arredondada (cantos 16px, mais acolhedora) · Contida (cantos 8px, mais sóbria e densa)?
9. **Fonte** — Figtree (padrão, melhor leitura em tela) · Wix Madefor Display (mais identidade de marca) · Arial (neutra, igual aos documentos do Office)? Mostre os prós e contras da §3.5.
10. **Login** — O produto tem login? Variação **com elementos** (padrão da espécie) ou **com foto** (de qual coleção do Imaz, §4)?
11. **Densidade** — As listas começam em Confortável (padrão) ou Compacto?

Se a pessoa responder "tanto faz" para algum item, use a recomendação e diga qual escolheu. **Depois de todas as respostas, confira de novo a matriz da §3.6 com a receita completa** (sidebar × cor de tema × superfície) e avise antes de gravar.

### Depois das respostas

1. Mostre a receita em uma tabela curta e peça confirmação.
2. Grave `regreen.tema.json` na raiz do projeto:
   ```json
   {
     "produto": "Gestão de Terras",
     "versao_skill": "2.0",
     "tema": "nascente",
     "especie": "samambaiacu",
     "superficie": "gelo",
     "sidebar": "mata",
     "forma": "arredondada",
     "fonte": "figtree",
     "densidade": "confortavel",
     "telas": "multiplas",
     "tela_principal": "operacional",
     "login": "foto",
     "login_imagem": "Imaz › Beauty Shots 2026 › Ipê (salva em public/brand/login.jpg)",
     "definido_em": "2026-11-23"
   }
   ```
3. Aplique no `<html>`: `data-rg-tema`, `data-rg-superficie`, `data-rg-sidebar`, `data-rg-forma`, `data-rg-fonte`, `data-rg-especie` (ver `code/temas.css`).
4. Peça à pessoa para registrar a receita na tabela do §5 (ou proponha a linha para ela colar).

## 2. O que cada escolha controla

| Eixo | Controla | Não controla (núcleo) |
|---|---|---|
| **Espécie** | Login com elementos, padrão e canto da sidebar, cabeçalho de boas-vindas, estados vazios, telas de sem acesso/erro, ícone/favicon do app | Logotipo (é sempre o mesmo), ícones de interface (Lucide), área de dados |
| **Sidebar** | Fundo, texto, item ativo e padrão da sidebar | Estrutura (itens, larguras, recolher) e regras de navegação |
| **Cor de tema** | Marcador do item ativo, eyebrow, botão tonal, filtro aplicado, linha selecionada, série 2 de gráfico | Botão primário (sempre Verde Mata), links, número de KPI, cores de status |
| **Superfície** | Fundo da área de trabalho e da moldura (sidebar) | Cards e painéis (sempre brancos) |
| **Forma** | Raios de contêiner, card, campo e bloco interno | Pílulas (botões, tags, chips são sempre pílula) |
| **Fonte** | Família de toda a interface e pesos Medium/SemiBold | Escala de tamanhos (12 · 14 · 16 · 20 · 24 · 32) |

## 3. Opções aprovadas

### 3.1 Espécies (sistema gráfico do Brandbook)

Módulos de uma cor só, em `code/especies.ts` e `assets/especies/`. Cores permitidas para o módulo: **Branco Solar, Verde das Mudas ou Verde Mata**. Nunca outra cor, gradiente, contorno ou distorção.

| Espécie | Chave | Caráter |
|---|---|---|
| Pau-brasil | `pau-brasil` | Folíolos ovais em fileira — ordenado, bom para produtos de processo |
| Samambaiaçu | `samambaiacu` | Fronde arqueada — orgânico, bom para campo e restauração |
| Orquídea | `orquidea` | Flor — delicado, bom para biodiversidade e pessoas |
| Trepadeiras | `trepadeira` | Folhas recortadas em arco — energético, bom para crescimento e comercial |
| Folha em chevron | `chevron` | Folhas em V empilhadas — direcional; nome a confirmar com Marketing |

**A espécie não é só do login: ela acompanha o produto na área logada.** Componentes prontos em `code/Especie.tsx` (`PadraoEspecie`, `ModuloEspecie`, `CantoEspecie`).

| Lugar | Como | Componente |
|---|---|---|
| **Login com elementos** | Padrão tom sobre tom em Verde Mata 700 sobre Verde Mata + um módulo grande em Verde das Mudas saindo pelo canto | `LoginSplit variante="elementos"` |
| **Sidebar** | Um módulo grande cortado no canto inferior, tom sobre tom (`--rg-sidebar-pattern`), atrás do rodapé da sidebar | `CantoEspecie cor="var(--rg-sidebar-pattern)"` |
| **Cabeçalho de boas-vindas / home** | Faixa no topo da página inicial com o padrão tom sobre tom (no máximo 160px de altura), título por cima | `PadraoEspecie cor="var(--rg-tema-tint)"` |
| **Estados vazios** | Um módulo isolado de 48–64px em Verde das Mudas acima da mensagem | `ModuloEspecie` |
| **Sem acesso, erro, página não encontrada, onboarding** | Módulo grande no canto do card | `CantoEspecie` |
| **Ícone do app / favicon** | Módulo em Verde das Mudas sobre quadrado Verde Mata | — |

Regras:
- **No máximo uma região decorada por tela** (além da sidebar).
- **Sempre tom sobre tom** (contraste do padrão com o fundo abaixo de 1,3:1), exceto o módulo grande do login e o de estados vazios, que podem ser Verde das Mudas.
- **Nunca atrás ou dentro de dados**: tabela, gráfico, mapa, quadro kanban, formulário, card de KPI. Em telas operacionais, a espécie só aparece na sidebar e em estados vazios.
- Decoração, nunca contêiner nem botão; `aria-hidden`, sem animação.

### 3.2 Cor de tema

| Tema | Chave | Sólido | Fundo claro | Texto (≥ 5,9:1) |
|---|---|---|---|---|
| Verde das Mudas (padrão) | `mudas` | `#68C153` | `#EAF6E6` | `#2D6A1F` |
| Azul Nascente | `nascente` | `#419BDC` | `#E8F2FA` | `#1F5F94` |
| Roxo Ipê | `ipe` | `#AFA5F5` | `#EFEDFD` | `#4B3FA8` |
| Laranja Mico Leão | `mico` | `#F0962D` | `#FDEEDC` | `#8A4B00` |

**Fora de tema:** Amarelo Pau-Brasil (colide com "atenção") e Vermelho Bromélia (reservado a "crítico"). Com tema Nascente, a tag "info" e, com tema Ipê, a tag "IA" ficam parecidas com o tema: mantenha sempre ícone + texto nas tags.

### 3.3 Superfície

| Opção | Área de trabalho | Moldura (sidebar) | Quando |
|---|---|---|---|
| `gelo` (padrão) | Verde-gelo `#F4F8F2` | Creme | Uso geral |
| `creme` | Branco Solar `#FCF2EB` | Branco | Produtos mais institucionais ou voltados a pessoas |
| `branco` | Branco | Creme | Muita tabela e leitura de dados |

### 3.4 Forma

`arredondada` (16 · 14 · 12 · 10px) ou `contida` (8 · 8 · 6 · 6px). Botões, tags e chips continuam em pílula nas duas.

### 3.5 Fonte

| Fonte | A favor | Contra |
|---|---|---|
| `figtree` (padrão) | Melhor leitura em 12–14px; 4 pesos dão hierarquia fina; números alinham bem | Não é fonte da marca; muito usada em produtos de tecnologia |
| `wix-display` | Da família da marca; títulos e números com identidade | Desenhada para tamanhos grandes: em texto pequeno cansa mais; só Regular e Bold |
| `arial` | Já instalada em todo lugar; igual aos documentos do Office; carrega na hora | Visual datado e genérico; só Regular e Bold, hierarquia "tudo ou nada" |

### 3.6 Sidebar e combinações com aviso

Só para apps com duas ou mais telas. A variação muda o fundo, o texto, o item ativo e o padrão da espécie (`data-rg-sidebar` em `code/temas.css`).

| Variação | Chave | Fundo | Texto | Item ativo |
|---|---|---|---|---|
| Clara (padrão) | `clara` | Moldura da superfície (creme ou branco) | Tinta secundária | Chip branco, texto Verde Mata, marcador na cor de tema |
| Verde Mata | `mata` | `#003714` | Creme 80% (8,35:1) | Fundo Verde Mata 700, texto branco, marcador na cor de tema |
| Cor do tema suave | `tema-suave` | Fundo claro do tema | Tinta secundária (≥ 5,28:1) | Chip branco, marcador na tinta do tema |
| Cor do tema forte | `tema-forte` | Cor do tema cheia (Nascente usa `#6DB3E6`) | Verde Mata (≥ 5,85:1) | Chip branco, marcador Verde Mata |

**Matriz sidebar × cor de tema** (✓ liberado · ⚠ avisar a pessoa e oferecer alternativa · ✗ bloqueado):

| Sidebar ↓ / Tema → | Mudas | Nascente | Ipê | Mico Leão |
|---|---|---|---|---|
| Clara | ✓ | ✓ | ✓ | ✓ |
| Tema suave | ✓ | ✓ | ✓ | ✓ |
| Verde Mata | ⚠ com superfície verde-gelo (tela verde demais) · ✓ com creme ou branco | ✓ | ✓ | ✓ |
| Tema forte | ✗ com superfície verde-gelo (verde sobre verde, sem separação) · ⚠ com creme ou branco (muito verde) | ✓ | ✓ | ⚠ laranja em área grande lembra alerta crítico (Bromélia); use só em produto com poucos estados críticos |

Regras gerais (valem para qualquer combinação):
- ✗ **Texto branco sobre a cor do tema** em qualquer variação (nenhuma cor de tema passa no contraste com branco).
- ✗ **Sidebar e área de trabalho com o mesmo fundo** (a sidebar some): Clara já resolve isso trocando para branco quando a superfície é creme.
- ⚠ **Sidebar forte + login com elementos + muitos big numbers** na mesma app: muita cor de marca; prefira sidebar suave ou clara.
- A sidebar colorida não muda o resto da tela: botão primário continua Verde Mata, cards continuam brancos e status continuam com as cores próprias.

**Como avisar (IA):** ao detectar ⚠, diga em uma frase o problema e ofereça a alternativa mais próxima (ex.: "Sidebar Verde Mata com tema Mudas e superfície verde-gelo deixa a tela verde demais. Sugiro a superfície creme ou a sidebar clara. Quer manter assim mesmo?"). Grave a escolha só depois da resposta, e registre o aviso aceito no campo `"avisos"` da receita. Ao detectar ✗, não aplique: explique e peça outra escolha.

### 3.7 Login

| Variação | Chave | Quando |
|---|---|---|
| Com elementos | `elementos` | Padrão. Não depende de foto; reforça a espécie do produto |
| Com foto | `foto` | Quando houver foto escolhida do Imaz **já salva no projeto** (`public/brand/`). Nunca o link do Imaz: ele expira em 1 hora |

As duas usam `code/LoginSplit.tsx` (prop `variante`). Sem foto disponível, a variação "foto" cai automaticamente para "elementos".

## 4. Imagens (coleções do Imaz)

Fotos de produtos vêm **só** das coleções públicas do Imaz abaixo (fonte: SharePoint › Public › Marketing › Projeto IA › *Projetos 2026 Antes e Depois.txt*). Nunca banco de imagens, nunca imagem gerada por IA.

| Grupo | Coleção | Link |
|---|---|---|
| Antes e Depois 2026 | Ouro Verde | https://imaz.app/collection/6ad8e417b775928c6be95f67 |
| | Entre Rios | https://imaz.app/collection/6ac8f93c231120e5453544ab |
| | Ipê | https://imaz.app/collection/6ac69d973f6bafd4bb811af7 |
| | Bom Futuro (antes) | https://imaz.app/collection/6ada11ea4aa47856b373127c |
| Beauty Shots 2026 | Entre Rios | https://imaz.app/collection/6acf8c3f54bbaa75851f814b |
| | Ipê | https://imaz.app/collection/6acf8da054bbaa75851f81b9 |
| | Bahia | https://imaz.app/collection/6ad8e704461df8b60c0f0f4e |
| Pessoas | Equipe re.green 2026 | https://imaz.app/collection/6ab57d7dc42acf3005fe716b |
| | Equipe re.green (antiga) | https://imaz.app/collection/6af4d10c469806bccaf15972 |
| Natureza | Bioflora 2026 | https://imaz.app/collection/6ab57d9cc42acf3005fe71e8 |
| | Fauna | https://imaz.app/collection/6afe01fb89ca688927777079 |
| Projetos antigos | Tesouro | https://imaz.app/collection/6a74cfd3342bb64a8ead9cb0 |
| | Pioneira | https://imaz.app/collection/6a6a27444c644d7ba2363f9b |
| | Ouro Verde | https://imaz.app/collection/6a6a1327b14e73af7b395d84 |
| | Muanza | https://imaz.app/collection/6a6a0f204c644d7ba2363324 |
| | Limeira | https://imaz.app/collection/6a6a0e784c644d7ba23632a1 |
| | Jataituba | https://imaz.app/collection/6a6a0e14b14e73af7b395ad0 |
| | Ipê | https://imaz.app/collection/6a6a0b0a9a912b48910d0af4 |
| | Gameleira | https://imaz.app/collection/6a6a09414c644d7ba2363028 |
| | Entre Rios | https://imaz.app/collection/6a69ff33b14e73af7b3953de |
| | Bom Jardim | *mesmo link de Entre Rios no arquivo original — confirmar com Marketing* |
| | Belo Horizonte | https://imaz.app/collection/6a69f9244c644d7ba2362733 |

Como usar:
- **Login e capas:** prefira *Beauty Shots* (paisagem, verde saturado). **Estados vazios e onboarding de pessoas:** *Equipe*. **Biodiversidade:** *Bioflora* e *Fauna*. **Antes e Depois:** só em telas que comparam o mesmo lugar no tempo, sempre com data e nome do projeto.
- A IA normalmente não consegue baixar do Imaz: **peça à pessoa** a foto escolhida (arquivo ou URL direta) e coloque em `public/brand/`. Enquanto não houver foto, use o padrão da espécie.
- Foto com pessoas identificáveis só da coleção *Equipe*; nunca recorte rostos nem use para ilustrar dados.

## 5. Registro de produtos

Cada produto com receita entra aqui. Antes de recomendar espécie e cor na entrevista, a IA consulta esta tabela e **evita repetir a mesma combinação de espécie + cor de tema**.

| Produto | Espécie | Tema | Superfície | Sidebar | Forma | Fonte | Login | Definido em |
|---|---|---|---|---|---|---|---|---|
| *(nenhum produto registrado ainda)* | | | | | | | | |

Para registrar: adicione uma linha aqui (commit no repositório da skill) com a receita do `regreen.tema.json` do produto.
