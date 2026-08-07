# Braza & Cia — Landing page

Landing page estática (HTML + CSS + JavaScript puro, sem dependências) para hamburgueria
artesanal com foco em delivery e retirada no balcão.

## Estrutura

```
index.html
assets/
  css/style.css     estilos + responsividade
  js/main.js        menu mobile, scroll suave, reveal, FAQ, links de WhatsApp
  img/*.svg         ilustrações placeholder (trocar por fotos reais)
```

## Como rodar

Basta abrir o `index.html` no navegador. Para servir localmente:

```bash
python -m http.server 5510
```

## O que trocar antes de publicar

| Item | Onde |
|---|---|
| Número do WhatsApp | `assets/js/main.js` → constante `WHATSAPP` (formato `5511999999999`) |
| Telefone dos links `tel:` | `index.html` (hero final e rodapé) |
| Endereço, horário, raio e frete | seção `#delivery` do `index.html` |
| Preços e descrições dos lanches | seção `#cardapio` do `index.html` |
| Depoimentos | seção `#depoimentos` (usar avaliações reais do Google) |
| CNPJ | rodapé |
| Dados do Google/schema.org | bloco `application/ld+json` no `<head>` |

As mensagens pré-preenchidas do WhatsApp ficam no atributo `data-msg` de cada link —
cada botão manda um texto diferente (pedido geral, lanche específico, cardápio completo).

## Imagens

Os arquivos em `assets/img/` são **ilustrações provisórias** feitas em SVG, no estilo
rústico/escuro do manifesto visual. Substitua pelas fotos reais mantendo os mesmos nomes
(ou atualizando o `src`), no formato `.webp` ou `.jpg`:

- `hero-burger` — hambúrguer suculento em still, fundo escuro (quadrado, ~900×900)
- `sobre-cozinha` — chapa/cozinha em ação (~900×620)
- `lanche-classico`, `lanche-bacon`, `lanche-cheddar`, `lanche-veggie` — foto individual de
  cada lanche (proporção ~4:3)

Os `<img>` já têm `width`/`height`, `loading="lazy"` (exceto o hero, que usa
`fetchpriority="high"`) e `decoding="async"` para não quebrar o layout nem atrasar o
carregamento no celular.

## Paleta

| Token | Valor | Uso |
|---|---|---|
| `--red` | `#C1272D` | primária: CTAs, destaques, faixa |
| `--ink` | `#1A1A1A` | secundária: rodapé, botão escuro |
| `--bg` / `--bg-2` | `#141110` / `#1C1817` | fundos alternados das seções |
| `--cream` | `#F7F1E8` | texto principal |
| `--gold` | `#E0A32E` | estrelas e selos de apoio |

Tipografia: **Alfa Slab One** (títulos, serifa robusta) + **Inter** (texto), via Google Fonts.

## Acessibilidade e performance

- Skip link, foco visível, `aria-expanded`/`aria-controls` no menu e no FAQ.
- Animações respeitam `prefers-reduced-motion`.
- Sem framework, sem imagem raster pesada: apenas 1 CSS, 1 JS e SVGs.
