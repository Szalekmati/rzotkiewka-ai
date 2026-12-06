# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-12-06T12:31:45.562646Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 103.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 76 | 51.32% | 0.61596 | 1.03009 |
| Razem | v22_lab | 76 | 52.63% | 0.61536 | 1.02853 |
| bl1 | v21 | 25 | 48.00% | 0.65441 | 1.07886 |
| bl1 | v22_lab | 25 | 48.00% | 0.64993 | 1.07195 |
| bl2 | v21 | 24 | 50.00% | 0.60806 | 1.01977 |
| bl2 | v22_lab | 24 | 50.00% | 0.60972 | 1.02207 |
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

