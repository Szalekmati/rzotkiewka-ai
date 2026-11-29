# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-11-29T20:51:12.052795Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 84.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 54 | 55.56% | 0.58184 | 0.97946 |
| Razem | v22_lab | 54 | 57.41% | 0.58394 | 0.98195 |
| bl1 | v21 | 17 | 47.06% | 0.65613 | 1.07957 |
| bl1 | v22_lab | 17 | 47.06% | 0.65310 | 1.07570 |
| bl2 | v21 | 18 | 55.56% | 0.56213 | 0.95389 |
| bl2 | v22_lab | 18 | 55.56% | 0.57027 | 0.96522 |
| bl3 | v21 | 19 | 63.16% | 0.53403 | 0.91413 |
| bl3 | v22_lab | 19 | 68.42% | 0.53502 | 0.91392 |

Wyłączone po zmianie terminu lub drużyn: 0.

Parametry LAB pochodzą z kalibracji 2024/25. Bez ponownego dopasowywania.
Rozliczenia wymagają zaakceptowanego wyniku i minimum 3 h od rozpoczęcia.
Korekty wyników są dopisywane jako nowe obserwacje; raport używa najnowszej.
Kopie wejść i skróty pomagają kontrolować zmiany. Historia commitów jest dowodem czasu publikacji; sam hash nie jest zewnętrznym znacznikiem czasu.
Brak prognozy nie jest liczony jako nietrafiony typ. Nie zmieniamy silnika produkcyjnego.
Wyniki nie mierzą ROI. Mała próba nie rozstrzyga przewagi modelu.

## Błędy pobierania


## Pominięte w bieżącym uruchomieniu

