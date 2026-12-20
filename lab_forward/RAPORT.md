# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-12-20T01:23:04.668743Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 125.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 123 | 51.22% | 0.61698 | 1.02895 |
| Razem | v22_lab | 123 | 51.22% | 0.61588 | 1.02687 |
| bl1 | v21 | 37 | 45.95% | 0.65894 | 1.08809 |
| bl1 | v22_lab | 37 | 45.95% | 0.65538 | 1.08210 |
| bl2 | v21 | 40 | 47.50% | 0.61883 | 1.02958 |
| bl2 | v22_lab | 40 | 47.50% | 0.61929 | 1.02948 |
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

