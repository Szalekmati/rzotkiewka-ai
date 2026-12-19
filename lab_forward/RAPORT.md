# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-12-19T17:50:27.338643Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 125.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 121 | 51.24% | 0.61775 | 1.03023 |
| Razem | v22_lab | 121 | 51.24% | 0.61607 | 1.02728 |
| bl1 | v21 | 36 | 44.44% | 0.66245 | 1.09336 |
| bl1 | v22_lab | 36 | 44.44% | 0.65801 | 1.08612 |
| bl2 | v21 | 39 | 48.72% | 0.61909 | 1.03021 |
| bl2 | v22_lab | 39 | 48.72% | 0.61856 | 1.02853 |
| bl3 | v21 | 46 | 58.70% | 0.58162 | 0.98084 |
| bl3 | v22_lab | 46 | 58.70% | 0.58113 | 0.98017 |

Wyłączone po zmianie terminu lub drużyn: 0.

Parametry LAB pochodzą z kalibracji 2024/25. Bez ponownego dopasowywania.
Rozliczenia wymagają zaakceptowanego wyniku i minimum 3 h od rozpoczęcia.
Korekty wyników są dopisywane jako nowe obserwacje; raport używa najnowszej.
Kopie wejść i skróty pomagają kontrolować zmiany. Historia commitów jest dowodem czasu publikacji; sam hash nie jest zewnętrznym znacznikiem czasu.
Brak prognozy nie jest liczony jako nietrafiony typ. Nie zmieniamy silnika produkcyjnego.
Wyniki nie mierzą ROI. Mała próba nie rozstrzyga przewagi modelu.

## Błędy pobierania


## Pominięte w bieżącym uruchomieniu

