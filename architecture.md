# Arquitetura e direção visual — Dra. Hailla Victoria

## Direção visual

**Movimento:** odontologia boutique contemporânea, com presença digital editorial e acolhedora. A referência fornecida orienta a paleta azul-marinho, branco e azul vivo, mas a identidade principal é da profissional: **Dra. Hailla Victoria**.

**Princípios:** destacar a dentista sem inventar credenciais; facilitar o contato; apresentar os tratamentos com linguagem clara e responsável; manter leitura e navegação excelentes em celular.

**Cores:** azul-marinho profundo `#0B2343` dá presença e confiança; azul vivo `#246BCE` traduz a identidade observada na referência; azul-pálido `#EEF5FF` e branco dão leveza e contraste. Azul-cinza é usado apenas em textos secundários.

**Composição:** hero editorial em duas colunas com retrato profissional; foto de atendimento em moldura editorial; comparador do antes/depois em cartão responsivo com divisor deslizante, rótulos e recortes extraídos sem alterar o original. Bordas orgânicas, sombras suaves e detalhes azuis preservam unidade visual. Em telas pequenas, a página vira uma coluna com molduras proporcionais.

**Interação:** CTAs diretos e previsíveis; navegação por âncoras; menu móvel acessível; o comparador usa input nativo de faixa, aceitando mouse, toque e teclado e expondo o percentual via `aria-valuetext`; formulário simples que apenas compõe uma mensagem para o WhatsApp, sem armazenar dados no site. Respeita movimento reduzido.

**Tipografia:** Manrope para interface e títulos, com sans-serif do sistema como fallback; títulos em peso 700–800 e texto corrido confortável.

**Essência da marca:** odontologia conduzida pela Dra. Hailla Victoria para pessoas que buscam cuidado claro e próximo. Personalidade: acolhedora, cuidadosa, contemporânea.

**Voz:** confiante sem promessas clínicas. Exemplos: “Seu sorriso merece cuidado que acolhe.” / “Vamos conversar sobre o cuidado ideal para você?”

## Arquitetura técnica

Site institucional estático, sem dependências de framework ou servidor de aplicação. `public/index.html` contém a página semântica; `public/css/styles.css` controla identidade e responsividade; `public/js/main.js` contém menu, comparador e encaminhamento do formulário. `public/manus-routes.json` declara a rota pública. Preview serve os arquivos com `python3 -m http.server` na porta 3000. As três imagens oficiais são arquivos fornecidos pela usuária e mantidos sem alteração. Os dois painéis do comparador são recortes de exibição derivados da arte original, com a mesma largura e proporção para sincronizar o arraste; o original permanece intacto no projeto.

## Precisão e limites

A identidade pública é Dra. Hailla Victoria. Nosso Sorriso Odontologia aparece como clínica associada; a referência fornecida situa o atendimento em Senador Canedo e cita facetas em resina e porcelana, endodontia e ortodontia. O site não inventa endereço, horários, telefones além do WhatsApp fornecido, qualificações ou preços. A imagem antes/depois preserva o crédito e o CRO impresso no original e é identificada como caso individual, sem promessa de resultado típico ou garantido.
