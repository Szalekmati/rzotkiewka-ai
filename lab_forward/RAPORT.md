# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-12-19T17:06:35.076199Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 125.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 117 | 51.28% | 0.61814 | 1.03047 |
| Razem | v22_lab | 117 | 51.28% | 0.61632 | 1.02727 |
| bl1 | v21 | 32 | 43.75% | 0.66949 | 1.10212 |
| bl1 | v22_lab | 32 | 43.75% | 0.66420 | 1.09345 |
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

