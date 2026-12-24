# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-12-24T19:11:21.076394Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 125.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 125 | 51.20% | 0.61743 | 1.02944 |
| Razem | v22_lab | 125 | 51.20% | 0.61620 | 1.02720 |
| bl1 | v21 | 38 | 47.37% | 0.65650 | 1.08431 |
| bl1 | v22_lab | 38 | 47.37% | 0.65374 | 1.07945 |
| bl2 | v21 | 40 | 47.50% | 0.61883 | 1.02958 |
| bl2 | v22_lab | 40 | 47.50% | 0.61929 | 1.02948 |
| bl3 | v21 | 47 | 57.45% | 0.58464 | 0.98495 |
| bl3 | v22_lab | 47 | 57.45% | 0.58322 | 0.98301 |

Wyłączone po zmianie terminu lub drużyn: 0.

Parametry LAB pochodzą z kalibracji 2024/25. Bez ponownego dopasowywania.
Rozliczenia wymagają zaakceptowanego wyniku i minimum 3 h od rozpoczęcia.
Korekty wyników są dopisywane jako nowe obserwacje; raport używa najnowszej.
Kopie wejść i skróty pomagają kontrolować zmiany. Historia commitów jest dowodem czasu publikacji; sam hash nie jest zewnętrznym znacznikiem czasu.
Brak prognozy nie jest liczony jako nietrafiony typ. Nie zmieniamy silnika produkcyjnego.
Wyniki nie mierzą ROI. Mała próba nie rozstrzyga przewagi modelu.

## Błędy pobierania


## Pominięte w bieżącym uruchomieniu

