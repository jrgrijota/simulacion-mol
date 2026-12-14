# El mol: contar pesando

Simulación de [SimulaCiencia](https://simulaciencia.es) para 3.º y 4.º de ESO y 1.º de Bachillerato. Tres modos sobre un banco de laboratorio:

- **Contar pesando** (3.º ESO): se cuentan 10 lentejas, se pesan y con una división se sabe cuántas hay en un puñado. Garbanzos y arroz para ver la masa relativa. Tabla de pared «Paquetes para contar» (par, docena, centena, resma, mol).
- **Un mol de cada** (4.º ESO, pantalla de inicio): se pesa un mol de cobre, sal, agua… con espátula o cuentagotas, salta el sello «¡1 MOL!» y el vial se guarda en el estante, a escala de volumen. Modelo de partículas ampliado y columna «La cuenta» (m, n y N unidas por M y N_A, con factores de conversión y «Pide una cantidad»).
- **Gases** (1.º Bach): la vista se aleja; una caja con tapa libre marca el volumen de un mol de gas según la temperatura, la presión y la cantidad, junto a un balón y una botella.

## Parámetros del enlace

| Parámetro | Valores | Qué hace |
|---|---|---|
| `modo` | `contar`, `mol`, `gases` | Modo con el que se abre. |
| `sus` | `lenteja`, `garbanzo`, `arroz` · `C`, `Al`, `S`, `Fe`, `Cu`, `NaCl`, `agua`, `CaCO3` · `H2`, `He`, `N2`, `O2`, `CO2` | Lo que se cuenta, la sustancia o el gas, según el modo. |
| `t`, `p`, `n` | °C, atm (o `bar`), mol | Condiciones del modo Gases. |
| `masas` | `redondeadas` | Masas atómicas redondeadas (Cu = 63,5). |
| `fijo` | `1` | Oculta el cambio de modo. |

## Estructura

- `index.html`, `css/mol.css`
- `js/material/`: dibujos de la biblioteca común de material de laboratorio (SVG), sin retocar.
- `js/defs.js`, `js/dibujos.js`: tarros, viales, estante, modelos de partículas, caja de gas, balón y botella.
- `js/mol.js`: datos, modelo, gestos y columna.

Sin dependencias ni compilación: basta con abrir `index.html`. Solo en español por ahora.
