# Fuentes de los datos científicos / Scientific data sources

Todos los datos están en `main.js` (arreglo `waypointsData`). Los números de línea son de `main.js`.
Las líneas de "Detalles" (texto del búho) contienen varios datos en una sola línea: la versión en
español está en la línea indicada y la versión en inglés en la siguiente.

**Estado de verificación**
- ✅ **Buscado**: confirmado en diciembre de 2026 con resultados de búsqueda que citan la página de NASA.
  Las páginas de NASA no se pudieron abrir directamente, así que conviene revisarlas una vez a mano.
- ⏳ **Pendiente**: valor estándar de las fichas de NASA, pero no se pudo abrir la página para
  confirmarlo. Hay que revisarlo a mano en la URL indicada.

> El número de lunas cambia seguido. Para actualizarlo, cambia `MOONS` **y** `MOONS_AS_OF`
> (líneas 543–544 de `main.js`) al mismo tiempo.

## Lunas

| Dato | Línea | Valor | Estado | Fuente |
|---|---|---|---|---|
| Lunas de Mercurio | 601 | 0 | ⏳ | https://science.nasa.gov/mercury/facts/ |
| Lunas de Venus | 632 | 0 | ⏳ | https://science.nasa.gov/venus/facts/ |
| Lunas de la Tierra | 665 | 1 | ⏳ | https://science.nasa.gov/moon/facts/ |
| Lunas de Marte | 698 | 2 (Fobos y Deimos) | ⏳ | https://science.nasa.gov/mars/moons/ |
| Lunas de Júpiter | 544 / 724 | 115 (a agosto 2026) | ✅ | https://science.nasa.gov/jupiter/jupiter-moons/ |
| Lunas de Saturno | 544 / 756 | 293 (a agosto 2026) | ✅ | https://science.nasa.gov/saturn/moons/ |
| Lunas de Urano | 544 / 790 | 29 | ✅ (Space Place) | https://science.nasa.gov/uranus/moons/ · https://spaceplace.nasa.gov/how-many-moons/en/ |
| Lunas de Neptuno | 544 / 821 | 16 | ✅ (Space Place) | https://science.nasa.gov/neptune/moons/ · https://spaceplace.nasa.gov/how-many-moons/en/ |

Fuente oficial de nombres y confirmación de lunas: IAU / Minor Planet Center (https://minorplanetcenter.net/)
y la lista de satélites de JPL (https://ssd.jpl.nasa.gov/sats/discovery.html).

## Sol (líneas 549–576)

| Dato | Línea | Valor | Estado | Fuente |
|---|---|---|---|---|
| Temperatura de la superficie (fotosfera) | 559, 564 | ~5,500 °C | ⏳ | https://science.nasa.gov/sun/facts/ |
| Temperatura del núcleo | 559, 565 | ~15 millones °C | ⏳ | https://science.nasa.gov/sun/facts/ |
| Edad | 566 | 4,600 millones de años | ⏳ | https://science.nasa.gov/sun/facts/ |
| Masa | 567 | 99.8% de la masa del sistema solar | ⏳ | https://science.nasa.gov/sun/facts/ |
| Tipo / etapa de vida | 559 | Enana amarilla, a mitad de su vida | ⏳ | https://science.nasa.gov/sun/facts/ |
| Tiempo de viaje de la luz | 559 | ~8 minutos (8 min 20 s) | ⏳ | https://science.nasa.gov/sun/facts/ |
| Manchas solares | 559 | Más frías; algunas más grandes que la Tierra | ⏳ | https://science.nasa.gov/sun/sunspots/ |

## Mercurio (líneas 578–610)

| Dato | Línea | Valor | Estado | Fuente |
|---|---|---|---|---|
| Temperatura de día / de noche | 593 | 430 °C / -180 °C | ⏳ | https://science.nasa.gov/mercury/facts/ |
| Velocidad orbital | 593 | 47 km/s | ⏳ | https://science.nasa.gov/mercury/facts/ |
| Cuenca Caloris | 593 | ~1,550 km de diámetro | ⏳ | https://science.nasa.gov/mercury/facts/ |
| Año | 593 | 88 días | ⏳ | https://nssdc.gsfc.nasa.gov/planetary/factsheet/mercuryfact.html |
| Diámetro | 598 | 4,880 km | ⏳ | https://nssdc.gsfc.nasa.gov/planetary/factsheet/mercuryfact.html |
| Rotación (sideral) | 599 | 59 días terrestres | ⏳ | https://nssdc.gsfc.nasa.gov/planetary/factsheet/mercuryfact.html |
| Se encoge al enfriarse | 589 | — | ⏳ | https://science.nasa.gov/mercury/facts/ |

## Venus (líneas 612–641)

| Dato | Línea | Valor | Estado | Fuente |
|---|---|---|---|---|
| Temperatura media de la superficie | 629 | 464 °C | ⏳ | https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html |
| Rotación (sideral, retrógrada) / año | 624 | 243 días / 225 días | ⏳ | https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html |
| Volcanes y vulcanismo activo | 624 | Miles; algunos podrían estar activos | ⏳ | https://science.nasa.gov/venus/facts/ |

## Tierra (líneas 643–673)

| Dato | Línea | Valor | Estado | Fuente |
|---|---|---|---|---|
| Población | 663 | Más de 8,000 millones | ⏳ | ONU: https://www.un.org/en/global-issues/population |
| Agua en la superficie | 664 | 71% | ⏳ | USGS: https://www.usgs.gov/special-topics/water-science-school/science/how-much-water-there-earth |
| Capas de la atmósfera | 658 | 5 | ⏳ | https://science.nasa.gov/earth/facts/ |
| La Luna se aleja | 658 | 3.8 cm/año | ⏳ | https://science.nasa.gov/moon/facts/ |

## Marte (líneas 675–707)

| Dato | Línea | Valor | Estado | Fuente |
|---|---|---|---|---|
| Gravedad | 690 | 38% de la terrestre | ⏳ | https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html |
| Casquetes polares | 690 | Hielo de agua y CO2 congelado | ⏳ | https://science.nasa.gov/mars/facts/ |
| Ríos y lagos antiguos (Curiosity) | 690 | — | ⏳ | https://science.nasa.gov/mission/msl-curiosity/ |
| Atardeceres azules | 686 | — | ⏳ | https://science.nasa.gov/mars/facts/ |

## Júpiter (líneas 709–733)

| Dato | Línea | Valor | Estado | Fuente |
|---|---|---|---|---|
| Diámetro ecuatorial | 723 | 139,820 km | ⏳ | https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html |
| Le caben ~1,300 Tierras | 716 | ~1,300 | ⏳ | https://science.nasa.gov/jupiter/facts/ |
| Masa para ser estrella | 718 | ~80 veces la actual | ⏳ | https://science.nasa.gov/jupiter/facts/ |
| Duración del día | 718 | < 10 horas (~9.9 h) | ⏳ | https://science.nasa.gov/jupiter/facts/ |
| Campo magnético | 718 | 16 a 54 veces el de la Tierra | ⏳ | https://science.nasa.gov/jupiter/facts/ |
| Gran Mancha Roja | 725 | Tormenta observada desde hace siglos | ⏳ | https://science.nasa.gov/jupiter/facts/ |
| Océano de Europa | 718 | — | ⏳ | https://science.nasa.gov/jupiter/moons/europa/ |

## Saturno (líneas 735–765)

| Dato | Línea | Valor | Estado | Fuente |
|---|---|---|---|---|
| Duración del día | 755 | 10.7 horas | ⏳ | https://science.nasa.gov/saturn/facts/ |
| Densidad menor que el agua | 754 | 0.687 g/cm³ | ⏳ | https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html |
| Anillos podrían desaparecer | 748 | En 100 a 300 millones de años | ⏳ | https://www.nasa.gov/solar-system/nasa-research-reveals-saturn-is-losing-its-rings-at-worst-case-scenario-rate/ |
| Hexágono, Titán, emite más energía | 748 | — | ⏳ | https://science.nasa.gov/saturn/facts/ |

## Urano (líneas 767–799)

| Dato | Línea | Valor | Estado | Fuente |
|---|---|---|---|---|
| Temperatura mínima | 787 | -224 °C | ⏳ | https://science.nasa.gov/uranus/facts/ |
| Inclinación del eje | 788 | 98° (97.77°) | ⏳ | https://nssdc.gsfc.nasa.gov/planetary/factsheet/uranusfact.html |
| Año | 782 | 84 años | ⏳ | https://science.nasa.gov/uranus/facts/ |
| Anillos | 782 | 13 | ⏳ | https://science.nasa.gov/uranus/facts/ |
| Nombres de lunas (Shakespeare y Pope) | 782 | — | ⏳ | https://science.nasa.gov/uranus/moons/ |
| Sulfuro de hidrógeno (huele a huevo podrido) | 778 | — | ⏳ | https://science.nasa.gov/uranus/facts/ |

## Neptuno (líneas 801–830)

| Dato | Línea | Valor | Estado | Fuente |
|---|---|---|---|---|
| Vientos | 818 | Más de 2,000 km/h | ⏳ | https://science.nasa.gov/neptune/facts/ |
| Año | 819 | 165 años | ⏳ | https://science.nasa.gov/neptune/facts/ |
| Descubierto en 1846 por cálculo | 813, 820 | — | ⏳ | https://science.nasa.gov/neptune/facts/ |
| Ancho respecto a la Tierra | 813 | Casi 4 veces (49,528 km vs 12,756 km) | ⏳ | https://nssdc.gsfc.nasa.gov/planetary/factsheet/neptunefact.html |
| Géiseres de Tritón | 813 | Gas de nitrógeno y polvo | ⏳ | https://science.nasa.gov/neptune/moons/triton/ |

## Vía Láctea (líneas 832–855)

| Dato | Línea | Valor | Estado | Fuente |
|---|---|---|---|---|
| Estrellas | 844 | 100,000 a 400,000 millones | ⏳ | https://science.nasa.gov/resource/the-milky-way-galaxy/ |
| Tipo | 845 | Espiral barrada | ⏳ | https://science.nasa.gov/resource/the-milky-way-galaxy/ |
| Diámetro | 846 | ~100,000 años luz | ⏳ | https://science.nasa.gov/resource/the-milky-way-galaxy/ |
| Edad | 839 | ~13,600 millones de años | ⏳ | ESA: https://www.esa.int/Science_Exploration/Space_Science/Gaia |
| Velocidad | 839 | ~600 km/s (respecto al fondo cósmico) | ⏳ | — (buscar fuente primaria) |
| Choque con Andrómeda | 837 | Posible, no seguro | ⏳ | https://science.nasa.gov/missions/hubble/ |

## Escala del modelo 3D

Los tamaños (`size`) y las posiciones (`x`) de los planetas en la escena 3D **no** están a escala:
se eligieron para que todo quepa en pantalla. No son datos científicos.
