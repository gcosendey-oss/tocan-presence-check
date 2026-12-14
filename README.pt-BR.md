# Tocan Presence Check

**Descubra se os assistentes de IA conseguem encontrar, entender e recomendar uma empresa local.**

O Tocan Presence Check é uma ferramenta de linha de comando em Node.js, sem dependências. Ela lê a página inicial da empresa, o `robots.txt`, o `sitemap.xml` e o `llms.txt`, depois gera uma nota de 0 a 100 com evidências e correções prioritárias.

[English](README.md)

## Como usar

Execute direto do GitHub:

```bash
npx github:gcosendey-oss/tocan-presence-check https://empresa.com.br --lang pt-BR
```

Relatório em HTML:

```bash
npx github:gcosendey-oss/tocan-presence-check https://empresa.com.br \
  --lang pt-BR \
  --format html \
  --output relatorio-presenca.html
```

JSON para automações:

```bash
npx github:gcosendey-oss/tocan-presence-check https://empresa.com.br \
  --lang pt-BR \
  --format json
```

## O que é verificado

- Título, descrição, idioma, URL canônica e Open Graph
- Telefone clicável, WhatsApp, endereço e perfis oficiais
- Dados estruturados `LocalBusiness`, endereço, coordenadas e horários
- FAQ, serviços, produtos e área atendida
- `robots.txt`, sitemap, `llms.txt`, viewport e HTTPS

## Desenvolvimento local

Requer Node.js 18 ou mais novo.

```bash
git clone https://github.com/gcosendey-oss/tocan-presence-check.git
cd tocan-presence-check
npm test
node bin/tocan-presence-check.js https://empresa.com.br --lang pt-BR
```

## Limites

- A auditoria lê a página inicial e os arquivos padrão de descoberta. Ela ainda não navega pelo site inteiro.
- Não coleta dados do Google Maps nem de assistentes de IA.
- Uma nota alta significa que os sinais públicos do site estão completos e legíveis por máquinas. Não garante posição, citação ou recomendação.
- Os dados estruturados devem sempre corresponder às informações visíveis da empresa.

## Por que a Tocan criou

A Tocan ajuda empresas locais de Palmas a serem encontradas, entendidas e contatadas com mais facilidade por clientes e assistentes de IA. Este verificador open source é a camada gratuita de diagnóstico. A implantação e o trabalho contínuo de presença podem ser feitos pela própria empresa, por sua agência ou pela Tocan.

## Licença

MIT © 2026 Tocan Tecnologia
