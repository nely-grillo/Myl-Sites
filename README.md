# Myl Sites

Site de uma página da **Myl Sites**, que faz sites simples para salões, barbearias e clínicas de estética que aparecem no Google mas ainda não têm site.

Feito em HTML, CSS e JavaScript puros, sem frameworks. Pronto para hospedagem estática.

---

## Estrutura

```
index.html   → conteúdo e SEO (title, description, Open Graph, favicon)
style.css    → visual (mobile first)
script.js    → objeto CONFIG com todos os dados editáveis + comportamento
img/         → imagens otimizadas em WebP, logo, favicons e imagem de compartilhamento
```

Os PNGs originais (alta resolução) ficam na raiz da pasta, mas **não vão para o repositório** (ver `.gitignore`). Eles só servem para gerar novas versões das imagens.

## Como editar

Quase tudo se muda no topo do `script.js`, no objeto `CONFIG`:

| Campo | Para que serve | Valor atual |
|---|---|---|
| `preco` | Preço da criação | 497 |
| `precoLancamento`, `vagasLancamento`, `ofertaAtiva` | Oferta de lançamento | 397, 3 primeiros clientes, ativa |
| `taxaAnual`, `ajustesAno` | Plano opcional "Eu cuido de tudo" | 197/ano, 4 ajustes |
| `prazo` | Prazo de entrega | Até 7 dias úteis depois de receber as informações e fotos |
| `pagamento` | Forma de pagamento | 50% + 50%; Pix, boleto e cartão (link Mercado Pago) |
| `dominioHospedagem`, `dominioHospedagemDetalhe` | Textos sobre domínio e hospedagem | ver arquivo |
| `whatsapp`, `whatsappMensagem` | WhatsApp Business e mensagem pronta | 5511927341564 |
| `email` | E-mail de contato | **a preencher** |
| `instagram` | Instagram | **a preencher** |

Campos que continuam entre colchetes (ex.: `[E-MAIL]`) são tratados como "não preenchidos" e o botão correspondente fica escondido. Deixar `whatsapp: ""` desliga todos os botões de WhatsApp.

O HTML também traz os mesmos textos como reserva (para quem abre sem JavaScript). Se mudar algo importante no `CONFIG`, vale atualizar o texto equivalente no `index.html`.

### Antes de publicar com domínio próprio
No `index.html`, procure por `TROCAR`:
- ativar a tag `canonical` com o endereço do site;
- trocar o `og:image` pelo endereço completo (ex.: `https://seudominio.com.br/img/og-image.jpg`).

### Ver localmente
```bash
python3 -m http.server 8091
```
e abrir `http://localhost:8091`.

---

## Identidade visual

- Inspiração: **lírio-do-brejo** (*Hedychium coronarium*): flores brancas, centro levemente amarelado, folhas verdes longas.
- Cores: verde escuro `#1F4D36`, verde folha `#4C8C5A`, verde claro `#E8F2E9`, branco `#FFFFFF`, texto `#1E2A23`, amarelo `#E9C95B` (só em detalhes).
- Fontes: **Fraunces** (títulos) e **Inter** (texto), via Google Fonts.
- A flor aparece com discrição: logo, divisores, fundo da seção de preço.

## Seções do site

1. Topo: logo, menu curto, botão "Quero meu site" (abre o WhatsApp)
2. Hero: "Seu negócio já está no Google. Agora ele pode ter um site."
3. Por que ter um site: mostrar serviços, facilitar o contato, passar confiança
4. O que vem no site: serviços, fotos, horários, endereço com mapa, botões de contato
5. Como funciona: conversa → informações e fotos → criação → revisão → publicação
6. Exemplo: modelo de site de salão, **identificado como exemplo ilustrativo**
7. Preço: R$ 497 (único), oferta de R$ 397 para os 3 primeiros em troca de depoimento, plano opcional R$ 197/ano
8. Perguntas frequentes
9. Contato: WhatsApp (e-mail e Instagram quando preenchidos)

Extras: botão flutuante de WhatsApp (some perto do contato e do rodapé), FAQ que abre uma pergunta por vez, link "Pular para o conteúdo", textos alternativos nas imagens.

## Regras de conteúdo (decididas no projeto)

- Não inventar depoimentos, clientes, números ou portfólio.
- Não prometer primeiro lugar no Google nem aumento de vendas.
- O exemplo é sempre identificado como ilustrativo.
- O site não restringe a região (a menção a São Paulo foi retirada).

---

## Decisões de negócio

### Domínio e hospedagem
Valores conferidos nas páginas oficiais em 13/12/2026:

| Item | Valor | Observação |
|---|---|---|
| Domínio .com.br no **Registro.br** | **R$ 40/ano** (2 anos R$ 76; 5 anos R$ 184; 10 anos R$ 364) | Renovação pelo mesmo valor. Pix, cartão ou boleto. |
| Domínio .com.br na GoDaddy | R$ 0,01 no 1º ano com **compra obrigatória de 3 anos**, depois R$ 64,99/ano | Sai mais caro que o Registro.br |
| Hospedagem **Cloudflare Pages** | Grátis: sites, requisições e tráfego ilimitados (até 100 projetos por conta) | Sem proibição de uso comercial encontrada; não pode processar cartão no plano grátis |
| Netlify | Plano grátis por créditos, voltado a uso individual | Descartado |
| GitHub Pages | Grátis, mas as regras não permitem usar "para rodar seu negócio online" | Evitar para sites de clientes |

**Padrão escolhido:** domínio no Registro.br, **sempre no CPF/CNPJ do cliente**, e hospedagem no Cloudflare Pages.

O Registro.br tem 4 contatos por domínio: titular, administrativo, técnico e cobrança. O contato **técnico** pode alterar o DNS e o de **cobrança** recebe o aviso de renovação e pode pagar. No plano opcional, a Myl Sites entra como contato técnico e de cobrança, e o domínio continua sendo do cliente.

### Duas opções para o cliente
- **A – 100% do cliente (padrão):** domínio no nome dele, pago por ele (R$ 40/ano); hospedagem gratuita em conta dele; acessos entregues.
- **B – "Eu cuido de tudo" (opcional): R$ 197/ano**, com renovação do domínio inclusa, site no ar e até 4 pequenos ajustes por ano (texto, preço, foto). Seção nova ou mudança de layout é cobrada à parte. O domínio continua no nome do cliente.
  - Margem: cerca de R$ 157/ano por cliente. Alternativas avaliadas: R$ 147 (mais fácil de vender no início) e R$ 247 (com mais ajustes).
  - O valor é uma estimativa e não veio de pesquisa de mercado. Reavaliar depois dos primeiros clientes.

### Prazo e pagamento
- **Prazo:** até 7 dias úteis **depois de receber todas as informações e fotos** (não a partir do pagamento).
- **Pagamento:** 50% para começar e 50% quando o site estiver aprovado, antes de ir para o ar. Pix, boleto e cartão (link de pagamento do Mercado Pago).

### Boas práticas combinadas
1. Combinar tudo por escrito, mesmo que seja no WhatsApp: valor, o que está incluso, rodadas de revisão (ex.: 2), prazo e pagamento.
2. Revisão = ajustes de texto, foto e cor. Seção nova ou mudança de layout depois da aprovação é cobrada à parte.
3. Mandar um checklist de materiais logo depois do sinal: logo, fotos, serviços e preços, horários, endereço, redes sociais.
4. Se o cliente não enviar o material em ~30 dias, o projeto volta para a fila.
5. Deixar claro que o sinal não é reembolsável depois que o trabalho começar.
6. Oferta de lançamento: combinar o depoimento antes de começar, inclusive a autorização para usar o nome do negócio e um print do site no portfólio.

---

## Pendências

- [ ] Preencher `email` e `instagram` no `CONFIG`
- [ ] Registrar o domínio da Myl Sites e ajustar `canonical` e `og:image`
- [ ] Publicar (recomendado: Cloudflare Pages conectado a este repositório)
