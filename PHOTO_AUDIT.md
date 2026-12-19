# Аудит фотографий Cafe Malina

## Источники и метод

- Каталог проверен рекурсивно в `public/images`, включая вложенные папки.
- Использование сверено по полям `image` в `src/lib/data/menu.ts`. Пути `/images/...` сопоставлены с файлами `public/images/...`.
- PDF «Малина меню 12_2026 (3).pdf» проверен по структуре встроенных растров и визуально по страницам меню. Отдельная серая маска прозрачности не считается фотографией.
- Исходные изображения и код не изменялись. Растры из PDF не сохранялись в каталог проекта.

## Сводка

| Показатель | Значение |
|---|---:|
| Файлы в `public/images` | 180 |
| JPEG | 175 |
| SVG | 5 |
| Уникальные пути изображений в `menu.ts` | 167 |
| Файлы, используемые в меню | 167 |
| Файлы без ссылки в `menu.ts` | 13 |
| Ссылки `menu.ts` без файла | 0 |
| Встроенные растровые объекты PDF | 230 |
| Цветные растровые объекты PDF (без серых масок) | 211 |
| Потенциальные отдельные карточные фото на страницах 3–16 | около 150 |

Количество около 150 — оценка фото карточек блюд после исключения фонов, декора и масок. PDF-объекты могут использоваться повторно, поэтому их число не равно числу уникальных блюд или уникальных фото.

## Полный каталог файлов

Размеры указаны в пикселях. В SVG размеры не объявлены, поэтому в графе стоит `—`. Размер файла приведён в байтах.

| Имя файла | Путь | Формат | Ширина × высота | Размер файла |
|---|---|---|---:|---:|
| `akari-hot.jpg` | `/images/akari-hot.jpg` | JPEG | 393 × 264 | 45 507 байт |
| `alyaska.jpg` | `/images/alyaska.jpg` | JPEG | 341 × 232 | 41 677 байт |
| `amerikano.jpg` | `/images/amerikano.jpg` | JPEG | 691 × 531 | 224 115 байт |
| `amigos.jpg` | `/images/amigos.jpg` | JPEG | 393 × 264 | 44 026 байт |
| `appetitnaya.jpg` | `/images/appetitnaya.jpg` | JPEG | 690 × 524 | 193 547 байт |
| `arriva.jpg` | `/images/arriva.jpg` | JPEG | 691 × 532 | 210 106 байт |
| `ayazava.jpg` | `/images/ayazava.jpg` | JPEG | 472 × 317 | 94 694 байт |
| `banzai-hot.jpg` | `/images/banzai-hot.jpg` | JPEG | 393 × 264 | 52 963 байт |
| `barbekyu.jpg` | `/images/barbekyu.jpg` | JPEG | 691 × 523 | 204 810 байт |
| `barselona.jpg` | `/images/barselona.jpg` | JPEG | 340 × 341 | 71 225 байт |
| `bavarskaya.jpg` | `/images/bavarskaya.jpg` | JPEG | 690 × 515 | 182 685 байт |
| `belissimo.jpg` | `/images/belissimo.jpg` | JPEG | 690 × 525 | 199 426 байт |
| `bomba.jpg` | `/images/bomba.jpg` | JPEG | 341 × 234 | 38 830 байт |
| `chiken-bekon.jpg` | `/images/chiken-bekon.jpg` | JPEG | 393 × 264 | 45 369 байт |
| `chiken-chiz.jpg` | `/images/chiken-chiz.jpg` | JPEG | 338 × 235 | 31 209 байт |
| `chiken-teriyaki.jpg` | `/images/chiken-teriyaki.jpg` | JPEG | 393 × 264 | 47 488 байт |
| `chuka-maki.jpg` | `/images/chuka-maki.jpg` | JPEG | 498 × 334 | 60 264 байт |
| `dabl-chiz.jpg` | `/images/dabl-chiz.jpg` | JPEG | 393 × 262 | 52 077 байт |
| `dabl-losos-chedder.jpg` | `/images/dabl-losos-chedder.jpg` | JPEG | 338 × 233 | 38 644 байт |
| `dabl-losos-premium.jpg` | `/images/dabl-losos-premium.jpg` | JPEG | 393 × 264 | 64 485 байт |
| `dabl-ugor-premium.jpg` | `/images/dabl-ugor-premium.jpg` | JPEG | 393 × 264 | 60 524 байт |
| `diablo.jpg` | `/images/diablo.jpg` | JPEG | 691 × 530 | 211 593 байт |
| `diego.jpg` | `/images/diego.jpg` | JPEG | 621 × 413 | 106 835 байт |
| `dinamit.jpg` | `/images/dinamit.jpg` | JPEG | 393 × 264 | 43 879 байт |
| `drakon.jpg` | `/images/drakon.jpg` | JPEG | 341 × 341 | 64 938 байт |
| `drink-americano.jpg` | `/images/drink-americano.jpg` | JPEG | 800 × 1199 | 80 727 байт |
| `drink-cappuccino.jpg` | `/images/drink-cappuccino.jpg` | JPEG | 800 × 448 | 39 323 байт |
| `drink-espresso.jpg` | `/images/drink-espresso.jpg` | JPEG | 800 × 533 | 51 706 байт |
| `drink-latte.jpg` | `/images/drink-latte.jpg` | JPEG | 800 × 1200 | 106 611 байт |
| `drink-tea.jpg` | `/images/drink-tea.jpg` | JPEG | 800 × 1000 | 76 401 байт |
| `dubai.jpg` | `/images/dubai.jpg` | JPEG | 393 × 264 | 43 900 байт |
| `duet.jpg` | `/images/duet.jpg` | JPEG | 339 × 234 | 40 714 байт |
| `dzhus.jpg` | `/images/dzhus.jpg` | JPEG | 393 × 264 | 43 360 байт |
| `ebi-maki.jpg` | `/images/ebi-maki.jpg` | JPEG | 498 × 334 | 61 790 байт |
| `ebi-set.jpg` | `/images/ebi-set.jpg` | JPEG | 491 × 327 | 85 027 байт |
| `egoist-set.jpg` | `/images/egoist-set.jpg` | JPEG | 512 × 341 | 89 490 байт |
| `ekstaz.jpg` | `/images/ekstaz.jpg` | JPEG | 338 × 237 | 41 780 байт |
| `evropei-skaya.jpg` | `/images/evropei-skaya.jpg` | JPEG | 690 × 521 | 186 354 байт |
| `fidzhi-spai-si.jpg` | `/images/fidzhi-spai-si.jpg` | JPEG | 393 × 264 | 48 295 байт |
| `fila-slivochnaya.jpg` | `/images/fila-slivochnaya.jpg` | JPEG | 393 × 262 | 62 538 байт |
| `filadelfiya-premium.jpg` | `/images/filadelfiya-premium.jpg` | JPEG | 393 × 264 | 44 632 байт |
| `filadelfiya-s-lososem-v-kunzhute.jpg` | `/images/filadelfiya-s-lososem-v-kunzhute.jpg` | JPEG | 340 × 236 | 40 850 байт |
| `filadelfiya-s-ugrem.jpg` | `/images/filadelfiya-s-ugrem.jpg` | JPEG | 339 × 314 | 59 196 байт |
| `filadelfiya-teriyaki-premium.jpg` | `/images/filadelfiya-teriyaki-premium.jpg` | JPEG | 393 × 264 | 46 600 байт |
| `filadelfiya-xl.jpg` | `/images/filadelfiya-xl.jpg` | JPEG | 819 × 546 | 434 271 байт |
| `filadelfiya.jpg` | `/images/filadelfiya.jpg` | JPEG | 339 × 239 | 37 922 байт |
| `firmennaya.jpg` | `/images/firmennaya.jpg` | JPEG | 691 × 530 | 194 731 байт |
| `firmennyi-hot.jpg` | `/images/firmennyi-hot.jpg` | JPEG | 393 × 264 | 50 442 байт |
| `flagman.jpg` | `/images/flagman.jpg` | JPEG | 393 × 264 | 49 044 байт |
| `frai-ebi-hot.jpg` | `/images/frai-ebi-hot.jpg` | JPEG | 393 × 262 | 43 037 байт |
| `gavai-skaya.jpg` | `/images/gavai-skaya.jpg` | JPEG | 690 × 531 | 218 409 байт |
| `grand-chiken-zapechennyi.jpg` | `/images/grand-chiken-zapechennyi.jpg` | JPEG | 630 × 419 | 124 687 байт |
| `gribnaya.jpg` | `/images/gribnaya.jpg` | JPEG | 691 × 528 | 207 555 байт |
| `gurman.jpg` | `/images/gurman.jpg` | JPEG | 690 × 523 | 173 899 байт |
| `hot-s-lososem.jpg` | `/images/hot-s-lososem.jpg` | JPEG | 393 × 264 | 45 844 байт |
| `italyanskaya.jpg` | `/images/italyanskaya.jpg` | JPEG | 691 × 527 | 233 965 байт |
| `kaliforniya-s-krabom.jpg` | `/images/kaliforniya-s-krabom.jpg` | JPEG | 337 × 232 | 42 162 байт |
| `kaliforniya-s-krevetkoi.jpg` | `/images/kaliforniya-s-krevetkoi.jpg` | JPEG | 339 × 232 | 47 347 байт |
| `kaliforniya-s-lososem.jpg` | `/images/kaliforniya-s-lososem.jpg` | JPEG | 338 × 236 | 48 302 байт |
| `kaliforniya-s-unagi.jpg` | `/images/kaliforniya-s-unagi.jpg` | JPEG | 339 × 234 | 46 485 байт |
| `kaliforniya-zapechennaya.jpg` | `/images/kaliforniya-zapechennaya.jpg` | JPEG | 393 × 264 | 50 146 байт |
| `kanada-premium.jpg` | `/images/kanada-premium.jpg` | JPEG | 393 × 264 | 52 737 байт |
| `kanada.jpg` | `/images/kanada.jpg` | JPEG | 340 × 238 | 43 043 байт |
| `kani-chiz.jpg` | `/images/kani-chiz.jpg` | JPEG | 393 × 264 | 39 968 байт |
| `kani-krim-hot.jpg` | `/images/kani-krim-hot.jpg` | JPEG | 393 × 264 | 46 962 байт |
| `kani-maki.jpg` | `/images/kani-maki.jpg` | JPEG | 498 × 334 | 58 540 байт |
| `kapa-maki.jpg` | `/images/kapa-maki.jpg` | JPEG | 533 × 358 | 68 117 байт |
| `karbonara.jpg` | `/images/karbonara.jpg` | JPEG | 691 × 525 | 232 977 байт |
| `kasumi.jpg` | `/images/kasumi.jpg` | JPEG | 339 × 234 | 41 307 байт |
| `khanadori.jpg` | `/images/khanadori.jpg` | JPEG | 341 × 304 | 59 299 байт |
| `khatamoto.jpg` | `/images/khatamoto.jpg` | JPEG | 339 × 233 | 48 296 байт |
| `khokai-hot.jpg` | `/images/khokai-hot.jpg` | JPEG | 393 × 264 | 45 749 байт |
| `khoku.jpg` | `/images/khoku.jpg` | JPEG | 393 × 262 | 47 829 байт |
| `khonako-hot.jpg` | `/images/khonako-hot.jpg` | JPEG | 393 × 264 | 47 428 байт |
| `khosomaki.jpg` | `/images/khosomaki.jpg` | JPEG | 339 × 227 | 40 572 байт |
| `klassik.jpg` | `/images/klassik.jpg` | JPEG | 494 × 331 | 96 250 байт |
| `kometa-hot.jpg` | `/images/kometa-hot.jpg` | JPEG | 393 × 264 | 44 845 байт |
| `legenda.jpg` | `/images/legenda.jpg` | JPEG | 339 × 235 | 42 275 байт |
| `lesnaya.jpg` | `/images/lesnaya.jpg` | JPEG | 690 × 527 | 209 658 байт |
| `long.jpg` | `/images/long.jpg` | JPEG | 341 × 232 | 41 677 байт |
| `margarita-s-vetchinoi.jpg` | `/images/margarita-s-vetchinoi.jpg` | JPEG | 691 × 529 | 206 086 байт |
| `master.jpg` | `/images/master.jpg` | JPEG | 393 × 264 | 46 710 байт |
| `mayami.jpg` | `/images/mayami.jpg` | JPEG | 339 × 233 | 39 187 байт |
| `maки-gril.jpg` | `/images/maки-gril.jpg` | JPEG | 512 × 341 | 86 195 байт |
| `mikaami.jpg` | `/images/mikaami.jpg` | JPEG | 393 × 264 | 53 001 байт |
| `mikassa.jpg` | `/images/mikassa.jpg` | JPEG | 339 × 237 | 45 617 байт |
| `morskoi-hot.jpg` | `/images/morskoi-hot.jpg` | JPEG | 502 × 334 | 81 762 байт |
| `myasnaya.jpg` | `/images/myasnaya.jpg` | JPEG | 691 × 526 | 216 237 байт |
| `naomi-maki.jpg` | `/images/naomi-maki.jpg` | JPEG | 731 × 487 | 322 361 байт |
| `nyu-i-ork.jpg` | `/images/nyu-i-ork.jpg` | JPEG | 393 × 262 | 52 667 байт |
| `okhotnichya.jpg` | `/images/okhotnichya.jpg` | JPEG | 691 × 496 | 204 133 байт |
| `okinava.jpg` | `/images/okinava.jpg` | JPEG | 393 × 264 | 44 751 байт |
| `orehovyi-sous.jpg` | `/images/orehovyi-sous.jpg` | JPEG | 197 × 197 | 20 204 байт |
| `ovaro.jpg` | `/images/ovaro.jpg` | JPEG | 338 × 234 | 43 987 байт |
| `pepperoni.jpg` | `/images/pepperoni.jpg` | JPEG | 691 × 531 | 217 219 байт |
| `pesto.jpg` | `/images/pesto.jpg` | JPEG | 691 × 528 | 182 290 байт |
| `pizza-burger.jpg` | `/images/pizza-burger.jpg` | JPEG | 691 × 528 | 219 008 байт |
| `pizza-cheder.jpg` | `/images/pizza-cheder.jpg` | JPEG | 1038 × 800 | 788 154 байт |
| `pizza-margarita.jpg` | `/images/pizza-margarita.jpg` | JPEG | 690 × 532 | 206 658 байт |
| `pizza-meksikanskaya.jpg` | `/images/pizza-meksikanskaya.jpg` | JPEG | 690 × 526 | 208 587 байт |
| `pizza-tajskaya.jpg` | `/images/pizza-tajskaya.jpg` | JPEG | 691 × 528 | 204 252 байт |
| `placeholder-beer.svg` | `/images/placeholder-beer.svg` | SVG | — | 312 байт |
| `placeholder-drink.svg` | `/images/placeholder-drink.svg` | SVG | — | 311 байт |
| `placeholder-pizza.svg` | `/images/placeholder-pizza.svg` | SVG | — | 312 байт |
| `placeholder-roll.jpg` | `/images/placeholder-roll.jpg` | JPEG | 400 × 300 | 3 025 байт |
| `placeholder-roll.svg` | `/images/placeholder-roll.svg` | SVG | — | 312 байт |
| `placeholder-sauce.svg` | `/images/placeholder-sauce.svg` | SVG | — | 312 байт |
| `po-bratski.jpg` | `/images/po-bratski.jpg` | JPEG | 690 × 530 | 187 063 байт |
| `prontissimo.jpg` | `/images/prontissimo.jpg` | JPEG | 690 × 530 | 224 386 байт |
| `sai-tama-premium.jpg` | `/images/sai-tama-premium.jpg` | JPEG | 393 × 264 | 50 559 байт |
| `sakura-hot.jpg` | `/images/sakura-hot.jpg` | JPEG | 391 × 263 | 45 493 байт |
| `samurai.jpg` | `/images/samurai.jpg` | JPEG | 692 × 460 | 298 286 байт |
| `satori-premium.jpg` | `/images/satori-premium.jpg` | JPEG | 393 × 264 | 42 279 байт |
| `sauce.jpg` | `/images/sauce.jpg` | JPEG | 800 × 533 | 51 847 байт |
| `se-ko.jpg` | `/images/se-ko.jpg` | JPEG | 393 × 264 | 56 215 байт |
| `segun.jpg` | `/images/segun.jpg` | JPEG | 341 × 239 | 40 950 байт |
| `set-akiyama.jpg` | `/images/set-akiyama.jpg` | JPEG | 486 × 326 | 114 255 байт |
| `set-dzen.jpg` | `/images/set-dzen.jpg` | JPEG | 492 × 330 | 92 015 байт |
| `set-egoist.jpg` | `/images/set-egoist.jpg` | JPEG | 512 × 341 | 89 490 байт |
| `set-fiesta.jpg` | `/images/set-fiesta.jpg` | JPEG | 506 × 337 | 83 223 байт |
| `set-fila-2xl.jpg` | `/images/set-fila-2xl.jpg` | JPEG | 516 × 347 | 124 201 байт |
| `set-filadelfiya-classic.jpg` | `/images/set-filadelfiya-classic.jpg` | JPEG | 551 × 370 | 135 673 байт |
| `set-filadelfiya-preium.jpg` | `/images/set-filadelfiya-preium.jpg` | JPEG | 516 × 347 | 124 201 байт |
| `set-fishka.jpg` | `/images/set-fishka.jpg` | JPEG | 818 × 545 | 351 447 байт |
| `set-fresh.jpg` | `/images/set-fresh.jpg` | JPEG | 757 × 505 | 323 673 байт |
| `set-imperiya.jpg` | `/images/set-imperiya.jpg` | JPEG | 551 × 370 | 126 652 байт |
| `set-miks.jpg` | `/images/set-miks.jpg` | JPEG | 524 × 349 | 85 884 байт |
| `set-morskoi.jpg` | `/images/set-morskoi.jpg` | JPEG | 606 × 404 | 156 911 байт |
| `set-pyateriochka.jpg` | `/images/set-pyateriochka.jpg` | JPEG | 572 × 356 | 122 329 байт |
| `set-rio.jpg` | `/images/set-rio.jpg` | JPEG | 884 × 588 | 416 082 байт |
| `set-slivochnyi-miks.jpg` | `/images/set-slivochnyi-miks.jpg` | JPEG | 584 × 389 | 117 685 байт |
| `set-slivochnyi.jpg` | `/images/set-slivochnyi.jpg` | JPEG | 464 × 349 | 85 625 байт |
| `set-solnce.jpg` | `/images/set-solnce.jpg` | JPEG | 735 × 490 | 360 492 байт |
| `set-yakudza.jpg` | `/images/set-yakudza.jpg` | JPEG | 501 × 336 | 83 625 байт |
| `set-yami-yami.jpg` | `/images/set-yami-yami.jpg` | JPEG | 512 × 343 | 113 287 байт |
| `set-zadarom.jpg` | `/images/set-zadarom.jpg` | JPEG | 605 × 377 | 119 556 байт |
| `set-zapechennyi-khit.jpg` | `/images/set-zapechennyi-khit.jpg` | JPEG | 527 × 350 | 103 109 байт |
| `set-zharennyi-khit.jpg` | `/images/set-zharennyi-khit.jpg` | JPEG | 527 × 350 | 103 109 байт |
| `shido.jpg` | `/images/shido.jpg` | JPEG | 338 × 238 | 41 426 байт |
| `slivochnyi-s-krevetkoi.jpg` | `/images/slivochnyi-s-krevetkoi.jpg` | JPEG | 393 × 264 | 55 417 байт |
| `slivochnyi-s-lososem.jpg` | `/images/slivochnyi-s-lososem.jpg` | JPEG | 393 × 264 | 51 279 байт |
| `slivochnyi-s-ugrem.jpg` | `/images/slivochnyi-s-ugrem.jpg` | JPEG | 393 × 264 | 57 897 байт |
| `slivochnyi-sous.jpg` | `/images/slivochnyi-sous.jpg` | JPEG | 270 × 270 | 14 847 байт |
| `sous-spaysi.jpg` | `/images/sous-spaysi.jpg` | JPEG | 240 × 241 | 26 143 байт |
| `status.jpg` | `/images/status.jpg` | JPEG | 590 × 396 | 172 111 байт |
| `stolichnaya.jpg` | `/images/stolichnaya.jpg` | JPEG | 690 × 532 | 226 055 байт |
| `syake-chiz.jpg` | `/images/syake-chiz.jpg` | JPEG | 339 × 237 | 35 082 байт |
| `syake-maki.jpg` | `/images/syake-maki.jpg` | JPEG | 494 × 328 | 55 604 байт |
| `syaki-teriyaki.jpg` | `/images/syaki-teriyaki.jpg` | JPEG | 393 × 264 | 47 488 байт |
| `syrnaya.jpg` | `/images/syrnaya.jpg` | JPEG | 690 × 531 | 239 791 байт |
| `tahira.jpg` | `/images/tahira.jpg` | JPEG | 513 × 338 | 99 112 байт |
| `tai-skii-premium.jpg` | `/images/tai-skii-premium.jpg` | JPEG | 393 × 262 | 46 720 байт |
| `taiti-premium.jpg` | `/images/taiti-premium.jpg` | JPEG | 393 × 262 | 56 555 байт |
| `temari.jpg` | `/images/temari.jpg` | JPEG | 393 × 264 | 53 293 байт |
| `tempura-chiken.jpg` | `/images/tempura-chiken.jpg` | JPEG | 529 × 352 | 88 493 байт |
| `teriyaki-chiz.jpg` | `/images/teriyaki-chiz.jpg` | JPEG | 689 × 459 | 145 860 байт |
| `teriyaki-hot.jpg` | `/images/teriyaki-hot.jpg` | JPEG | 556 × 370 | 100 520 байт |
| `teriyaki-maki.jpg` | `/images/teriyaki-maki.jpg` | JPEG | 393 × 264 | 47 488 байт |
| `tigr-premium.jpg` | `/images/tigr-premium.jpg` | JPEG | 393 × 264 | 48 903 байт |
| `tomago-chiz.jpg` | `/images/tomago-chiz.jpg` | JPEG | 339 × 236 | 38 087 байт |
| `tsezar-hot.jpg` | `/images/tsezar-hot.jpg` | JPEG | 393 × 264 | 47 168 байт |
| `tsezar-roll.jpg` | `/images/tsezar-roll.jpg` | JPEG | 393 × 264 | 47 579 байт |
| `tsezar.jpg` | `/images/tsezar.jpg` | JPEG | 690 × 531 | 222 499 байт |
| `tsyplenok-bbq.jpg` | `/images/tsyplenok-bbq.jpg` | JPEG | 690 × 521 | 226 634 байт |
| `unagi-chiz.jpg` | `/images/unagi-chiz.jpg` | JPEG | 393 × 264 | 60 524 байт |
| `unagi-maki.jpg` | `/images/unagi-maki.jpg` | JPEG | 498 × 334 | 66 669 байт |
| `vatikan.jpg` | `/images/vatikan.jpg` | JPEG | 339 × 235 | 42 953 байт |
| `vulkan.jpg` | `/images/vulkan.jpg` | JPEG | 339 × 233 | 29 243 байт |
| `yamai-ka-premium.jpg` | `/images/yamai-ka-premium.jpg` | JPEG | 393 × 262 | 43 176 байт |
| `yamato-premium.jpg` | `/images/yamato-premium.jpg` | JPEG | 393 × 264 | 52 471 байт |
| `yami-hot.jpg` | `/images/yami-hot.jpg` | JPEG | 393 × 264 | 46 638 байт |
| `yasunagi.jpg` | `/images/yasunagi.jpg` | JPEG | 339 × 238 | 41 434 байт |
| `zapechennaya-filadelfiya.jpg` | `/images/zapechennaya-filadelfiya.jpg` | JPEG | 339 × 235 | 45 363 байт |
| `zapechennyi-s-krevetkoi.jpg` | `/images/zapechennyi-s-krevetkoi.jpg` | JPEG | 393 × 264 | 46 332 байт |
| `zapechennyi-s-lososem.jpg` | `/images/zapechennyi-s-lososem.jpg` | JPEG | 393 × 264 | 43 302 байт |
| `zapechennyi-s-unagi.jpg` | `/images/zapechennyi-s-unagi.jpg` | JPEG | 393 × 264 | 44 572 байт |
| `zapechennyi-spai-si-s-krevetkoi.jpg` | `/images/zapechennyi-spai-si-s-krevetkoi.jpg` | JPEG | 552 × 367 | 97 315 байт |
| `zapechennyi-spai-si-s-lososem.jpg` | `/images/zapechennyi-spai-si-s-lososem.jpg` | JPEG | 594 × 395 | 109 862 байт |
| `zebra.jpg` | `/images/zebra.jpg` | JPEG | 338 × 234 | 40 829 байт |
| `zernistaya.jpg` | `/images/zernistaya.jpg` | JPEG | 690 × 529 | 210 558 байт |

## Привязка изображений к блюдам

Ниже приведены все записи меню с указанным путём к фото. Витринные записи и повторные ссылки сохранены как в исходном каталоге.

### Популярное — 4 записей
- Пепперони — `/images/pepperoni.jpg`
- Филадельфия — `/images/filadelfiya.jpg`
- Сет Фиеста — `/images/set-fiesta.jpg`
- Пивной сет Medium — `/images/placeholder-beer.svg`

### Пицца — 32 записей
- Маргарита с ветчиной — `/images/margarita-s-vetchinoi.jpg`
- Пепперони — `/images/pepperoni.jpg`
- Сырная — `/images/syrnaya.jpg`
- Гавайская — `/images/gavai-skaya.jpg`
- Карбонара — `/images/karbonara.jpg`
- Барбекю — `/images/barbekyu.jpg`
- Мясная — `/images/myasnaya.jpg`
- Цезарь — `/images/tsezar.jpg`
- Грибная — `/images/gribnaya.jpg`
- Пронтиссимо — `/images/prontissimo.jpg`
- Американо — `/images/amerikano.jpg`
- Аппетитная — `/images/appetitnaya.jpg`
- Аррива — `/images/arriva.jpg`
- Баварская — `/images/bavarskaya.jpg`
- Белиссимо — `/images/belissimo.jpg`
- Гурман — `/images/gurman.jpg`
- Диабло — `/images/diablo.jpg`
- Европейская — `/images/evropei-skaya.jpg`
- Зернистая — `/images/zernistaya.jpg`
- Итальянская — `/images/italyanskaya.jpg`
- Лесная — `/images/lesnaya.jpg`
- Охотничья — `/images/okhotnichya.jpg`
- Песто — `/images/pesto.jpg`
- По-братски — `/images/po-bratski.jpg`
- Столичная — `/images/stolichnaya.jpg`
- Фирменная — `/images/firmennaya.jpg`
- Цыпленок BBQ — `/images/tsyplenok-bbq.jpg`
- Бургер — `/images/pizza-burger.jpg`
- Маргарита — `/images/pizza-margarita.jpg`
- Мексиканская — `/images/pizza-meksikanskaya.jpg`
- Тайская — `/images/pizza-tajskaya.jpg`
- Чеддер с говядиной — `/images/pizza-cheder.jpg`

### Роллы — 46 записей
- Филадельфия — `/images/filadelfiya.jpg`
- Филадельфия с угрём — `/images/filadelfiya-s-ugrem.jpg`
- Филадельфия с лососем в кунжуте — `/images/filadelfiya-s-lososem-v-kunzhute.jpg`
- Канада — `/images/kanada.jpg`
- Калифорния с крабом — `/images/kaliforniya-s-krabom.jpg`
- Калифорния с креветкой — `/images/kaliforniya-s-krevetkoi.jpg`
- Калифорния с лососем — `/images/kaliforniya-s-lososem.jpg`
- Дракон — `/images/drakon.jpg`
- Аляска — `/images/alyaska.jpg`
- Барселона — `/images/barselona.jpg`
- Бомба — `/images/bomba.jpg`
- Вулкан — `/images/vulkan.jpg`
- Дабл-чиз — `/images/dabl-chiz.jpg`
- Джус — `/images/dzhus.jpg`
- Диего — `/images/diego.jpg`
- Дуэт — `/images/duet.jpg`
- Зебра — `/images/zebra.jpg`
- Касуми — `/images/kasumi.jpg`
- Лонг — `/images/long.jpg`
- Нью-Йорк — `/images/nyu-i-ork.jpg`
- Оваро — `/images/ovaro.jpg`
- Сегун — `/images/segun.jpg`
- Фиджи спайси — `/images/fidzhi-spai-si.jpg`
- Ханадори — `/images/khanadori.jpg`
- Хатамото — `/images/khatamoto.jpg`
- Хоку — `/images/khoku.jpg`
- Чикен бекон — `/images/chiken-bekon.jpg`
- Шидо — `/images/shido.jpg`
- Экстаз — `/images/ekstaz.jpg`
- Ясунаги — `/images/yasunagi.jpg`
- Тэмари — `/images/temari.jpg`
- Хосомаки — `/images/khosomaki.jpg`
- Унаги маки — `/images/unagi-maki.jpg`
- Сяке маки — `/images/syake-maki.jpg`
- Эби маки — `/images/ebi-maki.jpg`
- Чука маки — `/images/chuka-maki.jpg`
- Капа маки — `/images/kapa-maki.jpg`
- Кани маки — `/images/kani-maki.jpg`
- Наоми маки — `/images/naomi-maki.jpg`
- Терияки маки — `/images/teriyaki-maki.jpg`
- Статус — `/images/status.jpg`
- Самурай — `/images/samurai.jpg`
- Сливочный с креветкой — `/images/slivochnyi-s-krevetkoi.jpg`
- Сливочный с лососем — `/images/slivochnyi-s-lososem.jpg`
- Сливочный с угрём — `/images/slivochnyi-s-ugrem.jpg`
- Фила сливочная — `/images/fila-slivochnaya.jpg`

### Сеты — 28 записей
- Филадельфия XL — `/images/filadelfiya-xl.jpg`
- Сет Жаренный хит — `/images/set-zharennyi-khit.jpg`
- Сет Задаром — `/images/set-zadarom.jpg`
- Сет Морской — `/images/set-morskoi.jpg`
- Сет Рио — `/images/set-rio.jpg`
- Сет Сливочный — `/images/set-slivochnyi.jpg`
- Сет Фиеста — `/images/set-fiesta.jpg`
- Сет Филадельфия Classic — `/images/set-filadelfiya-classic.jpg`
- Сет Филадельфия Премиум — `/images/set-filadelfiya-preium.jpg`
- Сет Фишка — `/images/set-fishka.jpg`
- Сет Эгоист — `/images/set-egoist.jpg`
- Сет Якудза — `/images/set-yakudza.jpg`
- Эби сет — `/images/ebi-set.jpg`
- Сет Маки гриль — `/images/maки-gril.jpg`
- Фреш сет — `/images/set-fresh.jpg`
- Сет Микс — `/images/set-miks.jpg`
- Сет Жареный хит — `/images/set-zapechennyi-khit.jpg`
- Сет Дзен — `/images/set-dzen.jpg`
- Сет Империя — `/images/set-imperiya.jpg`
- Сет Сливочный Mix — `/images/set-slivochnyi-miks.jpg`
- Сет Запечённая пятёрочка — `/images/set-pyateriochka.jpg`
- Сет Ями-ями — `/images/set-yami-yami.jpg`
- Сет Филадельфия 2XL — `/images/placeholder-roll.jpg`
- Сет Акияма — `/images/set-akiyama.jpg`
- Сет Тахиро — `/images/tahira.jpg`
- Сет Аязава — `/images/ayazava.jpg`
- Сет Солнце Востока — `/images/set-solnce.jpg`
- Сет Classic — `/images/klassik.jpg`

### Запечённые и горячие — 45 записей
- Амигос — `/images/amigos.jpg`
- Ватикан — `/images/vatikan.jpg`
- Динамит — `/images/dinamit.jpg`
- Дубай — `/images/dubai.jpg`
- Легенда — `/images/legenda.jpg`
- Мастер — `/images/master.jpg`
- Маями — `/images/mayami.jpg`
- Миками — `/images/mikaami.jpg`
- Сёко — `/images/se-ko.jpg`
- Флагман — `/images/flagman.jpg`
- Цезарь ролл — `/images/tsezar-roll.jpg`
- Запечённая Филадельфия — `/images/zapechennaya-filadelfiya.jpg`
- Запечённый с креветкой — `/images/zapechennyi-s-krevetkoi.jpg`
- Запечённый с лососем — `/images/zapechennyi-s-lososem.jpg`
- Запечённый с унаги — `/images/zapechennyi-s-unagi.jpg`
- Запечённый спайси с креветкой — `/images/zapechennyi-spai-si-s-krevetkoi.jpg`
- Запечённый спайси с лососем — `/images/zapechennyi-spai-si-s-lososem.jpg`
- Калифорния запечённая — `/images/kaliforniya-zapechennaya.jpg`
- Гранд чикен запечённый — `/images/grand-chiken-zapechennyi.jpg`
- Калифорния с унаги — `/images/kaliforniya-s-unagi.jpg`
- Дабл лосось чеддер — `/images/dabl-losos-chedder.jpg`
- Микасса — `/images/mikassa.jpg`
- Кани чиз — `/images/kani-chiz.jpg`
- Сяке чиз — `/images/syake-chiz.jpg`
- Сяки терияки — `/images/syaki-teriyaki.jpg`
- Терияки чиз — `/images/teriyaki-chiz.jpg`
- Томаго чиз — `/images/tomago-chiz.jpg`
- Унаги чиз — `/images/unagi-chiz.jpg`
- Чикен чиз — `/images/chiken-chiz.jpg`
- Окинава — `/images/okinava.jpg`
- Акари Hot — `/images/akari-hot.jpg`
- Банзай Hot — `/images/banzai-hot.jpg`
- Кани-крим Hot — `/images/kani-krim-hot.jpg`
- Комета Hot — `/images/kometa-hot.jpg`
- Сакура Hot — `/images/sakura-hot.jpg`
- Темпура чикен — `/images/tempura-chiken.jpg`
- Терияки Hot — `/images/teriyaki-hot.jpg`
- Хонако Hot — `/images/khonako-hot.jpg`
- Цезарь Hot — `/images/tsezar-hot.jpg`
- Ями Hot — `/images/yami-hot.jpg`
- Hot с лососем — `/images/hot-s-lososem.jpg`
- Морской Hot — `/images/morskoi-hot.jpg`
- Фирменный Hot — `/images/firmennyi-hot.jpg`
- Фрай Эби Hot — `/images/frai-ebi-hot.jpg`
- Хокай Hot — `/images/khokai-hot.jpg`

### Премиум-роллы — 12 записей
- Дабл-лосось — `/images/dabl-losos-premium.jpg`
- Дабл-угорь — `/images/dabl-ugor-premium.jpg`
- Канада — `/images/kanada-premium.jpg`
- Сайтама — `/images/sai-tama-premium.jpg`
- Сатори — `/images/satori-premium.jpg`
- Таити — `/images/taiti-premium.jpg`
- Тайский — `/images/tai-skii-premium.jpg`
- Тигр — `/images/tigr-premium.jpg`
- Филадельфия — `/images/filadelfiya-premium.jpg`
- Филадельфия терияки — `/images/filadelfiya-teriyaki-premium.jpg`
- Ямайка — `/images/yamai-ka-premium.jpg`
- Ямато — `/images/yamato-premium.jpg`

### Пивные сеты — 2 записей
- Medium — `/images/placeholder-beer.svg`
- Max — `/images/placeholder-beer.svg`

### Фастфуд — 27 записей
- Фри 50г — `/images/placeholder-roll.svg`
- Фри 100г — `/images/placeholder-roll.svg`
- Фри 150г — `/images/placeholder-roll.svg`
- Картофель по-деревенски — `/images/placeholder-roll.svg`
- Наггетсы 6шт — `/images/placeholder-roll.svg`
- Наггетсы 12шт — `/images/placeholder-roll.svg`
- Наггетсы 18шт — `/images/placeholder-roll.svg`
- Креветки темпура 3шт — `/images/placeholder-roll.svg`
- Креветки темпура 6шт — `/images/placeholder-roll.svg`
- Креветки темпура 9шт — `/images/placeholder-roll.svg`
- Сырные палочки — `/images/placeholder-roll.svg`
- Луковые кольца — `/images/placeholder-roll.svg`
- Кольца кальмара — `/images/placeholder-roll.svg`
- Гренки чесночные — `/images/placeholder-roll.svg`
- Стрипсы — `/images/placeholder-roll.svg`
- Крылышки — `/images/placeholder-roll.svg`
- Крылышки острые — `/images/placeholder-roll.svg`
- Сендвич с фри — `/images/placeholder-roll.svg`
- Сендвич — `/images/placeholder-roll.svg`
- Картофель по-деревенски с колбасками — `/images/placeholder-roll.svg`
- Картофель по-деревенски с беконом — `/images/placeholder-roll.svg`
- Картофель фри с колбасками — `/images/placeholder-roll.svg`
- Картофель фри с беконом — `/images/placeholder-roll.svg`
- Соус сырный — `/images/placeholder-sauce.svg`
- Соус чесночный — `/images/placeholder-sauce.svg`
- Соус томатный — `/images/placeholder-sauce.svg`
- Соус кисло-сладкий — `/images/placeholder-sauce.svg`

### Лапша — 9 записей
- Удон с курицей — `/images/placeholder-roll.svg`
- Удон с беконом — `/images/placeholder-roll.svg`
- Удон с морепродуктами — `/images/placeholder-roll.svg`
- Фунчоза с курицей — `/images/placeholder-roll.svg`
- Фунчоза с беконом — `/images/placeholder-roll.svg`
- Фунчоза с морепродуктами — `/images/placeholder-roll.svg`
- Тяхан с курицей — `/images/placeholder-roll.svg`
- Тяхан с беконом — `/images/placeholder-roll.svg`
- Тяхан с морепродуктами — `/images/placeholder-roll.svg`

### Десерты — 5 записей
- Чизкейк классический — `/images/placeholder-roll.svg`
- Чизкейк шоколадный — `/images/placeholder-roll.svg`
- Чизкейк карамельно-ореховый — `/images/placeholder-roll.svg`
- Мороженое — `/images/placeholder-roll.svg`
- Молочный коктейль — `/images/placeholder-roll.svg`

### Напитки — 5 записей
- Чай — `/images/placeholder-drink.svg`
- Кофе эспрессо — `/images/placeholder-drink.svg`
- Кофе американо — `/images/placeholder-drink.svg`
- Кофе капучино — `/images/placeholder-drink.svg`
- Кофе латте — `/images/placeholder-drink.svg`

### Соусы — 7 записей
- Соус чесночный — `/images/placeholder-sauce.svg`
- Соус кисло-сладкий — `/images/placeholder-sauce.svg`
- Соус томатный — `/images/placeholder-sauce.svg`
- Соус сырный — `/images/placeholder-sauce.svg`
- Ореховый соус — `/images/placeholder-sauce.svg`
- Соус спайси — `/images/placeholder-sauce.svg`
- Сливочный соус — `/images/placeholder-sauce.svg`

## Файлы без ссылки из `menu.ts`

Файл отмечен как неиспользуемый, если его путь отсутствует среди значений `image` в `menuItems`. Это не исключает возможное использование в других компонентах.

- `chiken-teriyaki.jpg` — `/images/chiken-teriyaki.jpg`  JPEG  393 × 264 px  47 488 байт
- `drink-americano.jpg` — `/images/drink-americano.jpg`  JPEG  800 × 1199 px  80 727 байт
- `drink-cappuccino.jpg` — `/images/drink-cappuccino.jpg`  JPEG  800 × 448 px  39 323 байт
- `drink-espresso.jpg` — `/images/drink-espresso.jpg`  JPEG  800 × 533 px  51 706 байт
- `drink-latte.jpg` — `/images/drink-latte.jpg`  JPEG  800 × 1200 px  106 611 байт
- `drink-tea.jpg` — `/images/drink-tea.jpg`  JPEG  800 × 1000 px  76 401 байт
- `egoist-set.jpg` — `/images/egoist-set.jpg`  JPEG  512 × 341 px  89 490 байт
- `orehovyi-sous.jpg` — `/images/orehovyi-sous.jpg`  JPEG  197 × 197 px  20 204 байт
- `placeholder-pizza.svg` — `/images/placeholder-pizza.svg`  SVG  None × None px  312 байт
- `sauce.jpg` — `/images/sauce.jpg`  JPEG  800 × 533 px  51 847 байт
- `set-fila-2xl.jpg` — `/images/set-fila-2xl.jpg`  JPEG  516 × 347 px  124 201 байт
- `slivochnyi-sous.jpg` — `/images/slivochnyi-sous.jpg`  JPEG  270 × 270 px  14 847 байт
- `sous-spaysi.jpg` — `/images/sous-spaysi.jpg`  JPEG  240 × 241 px  26 143 байт

## Фотографии внутри PDF

PDF содержит встроенные изображения в печатном CMYK-профиле. Встроенные растры на страницах с меню блюд имеют такие исходные разрешения в PDF. Это не гарантирует, что весь растр является изолированным фото товара.

| Страницы | Блок меню | Примеры разрешений фото |
|---|---|---|
| 3–8 | Пицца | преимущественно 1 027–1 036 × 790–905 px |
| 9–13 | Роллы, горячие/запечённые и премиум | преимущественно 506–508 × 357–508 px |
| 14–15 | Сеты | преимущественно 668–669 × 505–670 px |
| 16 | Сеты, суши-бургеры и соусы | наборы около 668–670 × 516–646 px, соусы около 218–326 px |
| 17–19 | Фастфуд, лапша, пивные сеты, десерты и напитки | объекты около 494–1 527 px, включая декоративные изображения и маски |

У объектов на страницах 3–16 полное поле разрешений простирается примерно от 109 × 85 px до 2 430 × 3 437 px. Нижние значения относятся к мелким графическим элементам, верхние — к фоновым изображениям страниц. В PDF обнаружены 230 растровых XObject, включая серые маски; после исключения масок — 211 цветных растров. На страницах меню 3–16 находятся около 169 цветных растровых объектов. Примерно 150 из них выглядят как отдельные фото карточек, остальные — фоны, декоративные или составные изображения.

Отдельные фото технически можно извлечь из PDF. Однако цвета CMYK придётся преобразовать для веба, а обрезку и соответствие конкретным товарам нужно проверить вручную. В PDF фотография может быть встроена как часть карточной композиции. Я не назначал изображения блюдам только по сходству названия.

## Категории с заглушками фото

Здесь перечислены категории, где поле `image` явно ссылается на файл с именем `placeholder`.

- **Фастфуд** — 27 из 27 записей используют заглушку.
- **Лапша** — 9 из 9 записей используют заглушку.
- **Десерты** — 5 из 5 записей используют заглушку.
- **Напитки** — 5 из 5 записей используют заглушку.
- **Соусы** — 7 из 7 записей используют заглушку.
- **Пивные сеты** — 2 из 2 записей используют заглушку.
- **Сеты** — одна запись с заглушкой, «Сет Филадельфия 2XL».
- **Популярное** — один витринный пивной сет использует заглушку.
- Для пиццы, роллов, горячих/запечённых и премиум-роллов указаны конкретные файлы, не содержащие `placeholder` в имени.

Наличие другого файла с похожим именем не означает, что он относится к данной позиции. Здесь никаких автоматических замен не предполагается.

## Технические проблемы и риски

1. В каталоге есть 13 изображений без ссылки в `menu.ts`. Часть имён похожа на блюда или напитки, однако связь с позицией по одному имени не подтверждена.
2. Все 167 уникальных путей, указанные в `menu.ts`, существуют. Отсутствующих файловых ссылок не обнаружено.
3. У части категорий нет фото товаров, используются заглушки: фастфуд, лапша, десерты, напитки, соусы, пивные сеты и одна позиция сета.
4. Размеры JPEG отличаются примерно от 197 × 197 до 1 038 × 1 200 px. Многие роллы имеют ширину около 338–393 px; большинство пицц — около 690 px. Разрешение может ограничивать резкость при увеличенном показе.
5. В каталоге смешаны латинские и кириллические символы в именах, например `maки-gril.jpg`. При ручном копировании пути легко ошибиться.
6. PDF подготовлен для печати в CMYK и содержит отдельные изображения-маски. Для сайта нужно преобразование цветового пространства. Само извлечённое изображение может быть кропом или частью печатной карточки.
7. `set-zapechennyi-khit.jpg` и `set-zharennyi-khit.jpg` имеют одинаковые размеры 527 × 350 px и одинаковый размер файла 103 109 байт. Возможный дубль отмечен, файлы не удалялись и не переименовывались.

## Итог

- **Всего файлов изображений:** 180.
- **Используется в меню сайта:** 167 уникальных файлов.
- **Не используется в `menu.ts`:** 13 файлов.
- **Ссылок на отсутствующие файлы:** 0.
- **Потенциально извлекаемые фотографии из PDF:** около 150 отдельных фото карточек блюд на страницах 3–16. Технически найдено 211 цветных растровых объектов PDF во всём файле, но в это число входят фоновые, декоративные и составные растры.
- **Категории меню, которым нужны новые фото:** фастфуд, лапша, пивные сеты, десерты, напитки, соусы; также одна позиция в категории сетов.

Число около 150 является оценкой по карточкам, а не строгим перечнем уникальных блюд. Не создавались соответствия новых фото конкретным позициям и не менялись исходные файлы.
