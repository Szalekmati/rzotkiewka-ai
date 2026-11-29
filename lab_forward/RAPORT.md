# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-11-29T12:28:37.606260Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 76.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 47 | 59.57% | 0.56494 | 0.95535 |
| Razem | v22_lab | 47 | 61.70% | 0.57066 | 0.96356 |
| bl1 | v21 | 15 | 53.33% | 0.61689 | 1.02373 |
| bl1 | v22_lab | 15 | 53.33% | 0.61899 | 1.02706 |
| bl2 | v21 | 15 | 60.00% | 0.55507 | 0.94307 |
| bl2 | v22_lab | 15 | 60.00% | 0.56860 | 0.96344 |
| bl3 | v21 | 17 | 64.71% | 0.52781 | 0.90584 |
| bl3 | v22_lab | 17 | 70.59% | 0.52982 | 0.90765 |

Wyłączone po zmianie terminu lub drużyn: 0.

Parametry LAB pochodzą z kalibracji 2024/25. Bez ponownego dopasowywania.
Rozliczenia wymagają zaakceptowanego wyniku i minimum 3 h od rozpoczęcia.
Korekty wyników są dopisywane jako nowe obserwacje; raport używa najnowszej.
Kopie wejść i skróty pomagają kontrolować zmiany. Historia commitów jest dowodem czasu publikacji; sam hash nie jest zewnętrznym znacznikiem czasu.
Brak prognozy nie jest liczony jako nietrafiony typ. Nie zmieniamy silnika produkcyjnego.
Wyniki nie mierzą ROI. Mała próba nie rozstrzyga przewagi modelu.

## Błędy pobierania


## Pominięte w bieżącym uruchomieniu

