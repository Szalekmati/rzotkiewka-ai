# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-12-13T06:26:45.851151Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 123.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 99 | 53.54% | 0.61037 | 1.02049 |
| Razem | v22_lab | 99 | 54.55% | 0.60753 | 1.01535 |
| bl1 | v21 | 29 | 44.83% | 0.67299 | 1.10897 |
| bl1 | v22_lab | 29 | 44.83% | 0.66691 | 1.09883 |
| bl2 | v21 | 33 | 51.52% | 0.61398 | 1.02296 |
| bl2 | v22_lab | 33 | 51.52% | 0.61253 | 1.01972 |
| bl3 | v21 | 37 | 62.16% | 0.55807 | 0.94894 |
| bl3 | v22_lab | 37 | 64.86% | 0.55653 | 0.94602 |

Wyłączone po zmianie terminu lub drużyn: 0.

Parametry LAB pochodzą z kalibracji 2024/25. Bez ponownego dopasowywania.
Rozliczenia wymagają zaakceptowanego wyniku i minimum 3 h od rozpoczęcia.
Korekty wyników są dopisywane jako nowe obserwacje; raport używa najnowszej.
Kopie wejść i skróty pomagają kontrolować zmiany. Historia commitów jest dowodem czasu publikacji; sam hash nie jest zewnętrznym znacznikiem czasu.
Brak prognozy nie jest liczony jako nietrafiony typ. Nie zmieniamy silnika produkcyjnego.
Wyniki nie mierzą ROI. Mała próba nie rozstrzyga przewagi modelu.

## Błędy pobierania


## Pominięte w bieżącym uruchomieniu

