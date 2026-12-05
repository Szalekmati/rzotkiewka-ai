# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-12-05T20:50:43.092583Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 99.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 75 | 52.00% | 0.61284 | 1.02555 |
| Razem | v22_lab | 75 | 53.33% | 0.61321 | 1.02546 |
| bl1 | v21 | 25 | 48.00% | 0.65441 | 1.07886 |
| bl1 | v22_lab | 25 | 48.00% | 0.64993 | 1.07195 |
| bl2 | v21 | 23 | 52.17% | 0.59755 | 1.00451 |
| bl2 | v22_lab | 23 | 52.17% | 0.60247 | 1.01178 |
| bl3 | v21 | 27 | 55.56% | 0.58738 | 0.99412 |
| bl3 | v22_lab | 27 | 59.26% | 0.58836 | 0.99407 |

Wyłączone po zmianie terminu lub drużyn: 0.

Parametry LAB pochodzą z kalibracji 2024/25. Bez ponownego dopasowywania.
Rozliczenia wymagają zaakceptowanego wyniku i minimum 3 h od rozpoczęcia.
Korekty wyników są dopisywane jako nowe obserwacje; raport używa najnowszej.
Kopie wejść i skróty pomagają kontrolować zmiany. Historia commitów jest dowodem czasu publikacji; sam hash nie jest zewnętrznym znacznikiem czasu.
Brak prognozy nie jest liczony jako nietrafiony typ. Nie zmieniamy silnika produkcyjnego.
Wyniki nie mierzą ROI. Mała próba nie rozstrzyga przewagi modelu.

## Błędy pobierania


## Pominięte w bieżącym uruchomieniu

