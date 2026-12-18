# ARA 1937 — Planejador de Mercado Econômico

[English](README.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1937 logo">

**A fita de caixa que compara preço por unidade, não truque de embalagem.**

![print](assets/print.png)

## O que faz

Planejador local de orçamento de mercado que normaliza cada oferta para preço por 100 g, 100 ml ou unidade, escolhe a melhor marca por produto, soma a cesta vencedora contra seu orçamento e mostra a economia média frente aos piores preços unitários.

- Comparação de preço por unidade entre tamanhos de embalagem (g, kg, ml, l, unidades).
- Melhor oferta por produto com percentual de economia frente à pior.
- Total da cesta vencedora conferido contra seu orçamento, em estilo fita de caixa.

## Demo (offline, determinística)

```console
$ ./bin/ara1937 demo
ARA 1937 — Budget Grocery Planner (demo, 2026-12-18)
- Rice         0.50  Brand A · 5kg for 24.90 · 0.50 per 100 g · saves 15.6%
- Beans        0.85  Brand A · 1kg for 8.49 · 0.85 per 100 g · saves 14.9%
- Milk         0.55  Brand A · 1l for 5.49 · 0.55 per 100 ml · saves 14.2%
- Coffee       3.78  Brand A · 500g for 18.90 · 3.78 per 100 g · saves 10.0%
- Olive oil    5.99  Brand B · 750ml for 44.90 · 5.99 per 100 ml · saves 9.0%
- Eggs         0.73  Brand A · 30un for 21.90 · 0.73 per unit · saves 8.7%
6 products · basket 124.58 · avg saving 12.1% · budget 150.00 · within budget
```

## Entrada de exemplo

`exemplo/offers.json`:

```json
{
  "budget": 80,
  "offers": [
    {
      "product": "Rice",
      "brand": "A",
      "price": 24.9,
      "amount": 5,
      "unit": "kg"
    },
    {
      "product": "Rice",
      "brand": "B",
      "price": 5.9,
      "amount": 1,
      "unit": "kg"
    },
    {
      "product": "Coffee",
      "brand": "A",
      "price": 18.9,
      "amount": 500,
      "unit": "g"
    },
    {
      "product": "Coffee",
      "brand": "B",
      "price": 10.5,
      "amount": 250,
      "unit": "g"
    }
  ]
}
```

## Gráfico gerado pelo próprio código

![grafico](assets/grafico.svg)

## Como rodar

```sh
./bin/ara1937 demo
./bin/ara1937 compare exemplo/offers.json
./bin/ara1937 grafico assets/grafico.svg
./bin/ara1937 serve   # http://127.0.0.1:19370
make check
```

## API local

| Rota | Descrição |
|---|---|
| `GET /` | Interface web trilíngue (EN/PT/ES) |
| `GET /api/health` | JSON de saúde |
| `GET /api/demo` | JSON da demo determinística |
| `POST /api/compare` | Roda o planejador no seu JSON |

## Testes

A suíte de testes cobre o núcleo, a interface trilíngue (dicionários EN/PT/ES com as mesmas chaves, seletor de idioma salvo em `localStorage`, inglês por padrão) e os três READMEs linkados entre si.

## Privacidade

Tudo roda localmente, só em `127.0.0.1`. Sem contas, sem telemetria, sem rede externa, sem dependências além da biblioteca padrão. Seus dados nunca saem da sua máquina.

## Limites honestos

Os preços são os que você digita — o planejador não busca preços de lojas e não julga qualidade, frescor ou promoções. Confira rótulos e validades na loja; os totais são estimativas de planejamento na sua moeda.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
