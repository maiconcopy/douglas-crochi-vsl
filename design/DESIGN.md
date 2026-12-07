# DESIGN — VSL Bíblia Organizada por Temas

Página de VSL (peça de venda). Tudo a serviço da copy; uma ação: ir ao checkout Hotmart.

## Grade
- Coluna única de leitura: `--col: 680px`. Calha: `--gutter: clamp(20px, 5vw, 32px)`.
- Todo bloco usa `.wrap` (coluna + calha). Fundo pode ir de ponta a ponta; conteúdo nunca sai da coluna.
- Player vertical (9:16): até 400 px de largura; do tablet para cima a largura cai para o vídeo caber inteiro na altura da tela junto com a headline.

## Cor (direção St Stephen's: papel + tinta + ouro)
| Token | Valor | Uso |
|---|---|---|
| `--papel` | #F7F1E5 | fundo principal (página de Bíblia) |
| `--papel-2` | #EFE4CF | seções alternadas |
| `--tinta` | #0F2D35 | texto, seções escuras |
| `--tinta-2` | #41585F | texto secundário |
| `--ouro` / `--ouro-claro` | #B98A2C / #E2C47F | rótulos, números, filetes |
| `--marca` | rgba(233,190,92,.55) | marca-texto nas frases que vendem |
| `--cta` | #F5B21A | botão (a única cor quente forte da página) |
| `--cta-ink` | #1A1205 | texto do botão |

## Tipo
Montserrat em tudo (sem serifa na copy). Corpo 19 px no celular / 20 px no desktop, entrelinha 1,6.
H1 clamp(28–44 px) 800; H2 clamp(26–36 px) 800; botão 18–21 px 800 em caixa alta.

## Espaço e forma
Seção: 64 px (celular) a 96 px (desktop). Raio 14 px em cartões, 12 px no botão. Botão com altura mínima de 66 px.

## Liberação no pitch
Tudo abaixo do vídeo tem a classe `esconder`. Quem esconde e revela é só a VTurb (delay CTA do painel, um tempo por variante do A/B).
Prévia interna completa: `?liberar=1`.
