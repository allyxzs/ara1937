# ARA 1937 — Planificador de Compras Económicas

[English](README.md) · [Português](README.pt-BR.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1937 logo">

**La cinta de recibo que compara el precio por unidad, no trucos de envase.**

![print](assets/print.png)

## Qué hace

Planificador local de presupuesto de compras que normaliza cada oferta a precio por 100 g, 100 ml o unidad, elige la mejor marca por producto, suma la cesta ganadora frente a tu presupuesto y muestra el ahorro medio frente a los peores precios unitarios.

- Comparación de precio por unidad entre tamaños de envase (g, kg, ml, l, unidades).
- Mejor oferta por producto con porcentaje de ahorro frente a la peor.
- Total de la cesta ganadora comprobado frente a tu presupuesto, estilo cinta de recibo.

## Demo (sin conexión, determinista)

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

## Entrada de ejemplo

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

## Gráfico generado por el propio código

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```sh
./bin/ara1937 demo
./bin/ara1937 compare exemplo/offers.json
./bin/ara1937 grafico assets/grafico.svg
./bin/ara1937 serve   # http://127.0.0.1:19370
make check
```

## API local

| Ruta | Descripción |
|---|---|
| `GET /` | Interfaz web trilingüe (EN/PT/ES) |
| `GET /api/health` | JSON de estado |
| `GET /api/demo` | JSON de la demo determinista |
| `POST /api/compare` | Ejecuta el planificador con tu JSON |

## Pruebas

La suite de pruebas cubre el núcleo, la interfaz trilingüe (diccionarios EN/PT/ES con las mismas claves, selector de idioma guardado en `localStorage`, inglés por defecto) y los tres README enlazados entre sí.

## Privacidad

Todo se ejecuta localmente, solo en `127.0.0.1`. Sin cuentas, sin telemetría, sin red externa, sin dependencias más allá de la biblioteca estándar. Tus datos nunca salen de tu máquina.

## Límites honestos

Los precios son los que escribes: el planificador no busca precios de tiendas y no juzga calidad, frescura ni promociones. Revisa etiquetas y vencimientos en la tienda; los totales son estimaciones de planificación en tu moneda.

## Licencia

MIT © 2026 allyxzs. Consulta [LICENSE](LICENSE).
