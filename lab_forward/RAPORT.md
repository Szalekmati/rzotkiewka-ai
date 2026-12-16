# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-12-16T05:57:52.428136Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 125.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 107 | 52.34% | 0.61291 | 1.02272 |
| Razem | v22_lab | 107 | 52.34% | 0.61051 | 1.01838 |
| bl1 | v21 | 31 | 41.94% | 0.68069 | 1.11759 |
| bl1 | v22_lab | 31 | 41.94% | 0.67402 | 1.10703 |
| bl2 | v21 | 36 | 50.00% | 0.61301 | 1.02149 |
| bl2 | v22_lab | 36 | 50.00% | 0.61211 | 1.01916 |
| bl3 | v21 | 40 | 62.50% | 0.56028 | 0.95031 |
| bl3 | v22_lab | 40 | 62.50% | 0.55986 | 0.94896 |

Wyłączone po zmianie terminu lub drużyn: 0.

Parametry LAB pochodzą z kalibracji 2024/25. Bez ponownego dopasowywania.
Rozliczenia wymagają zaakceptowanego wyniku i minimum 3 h od rozpoczęcia.
Korekty wyników są dopisywane jako nowe obserwacje; raport używa najnowszej.
Kopie wejść i skróty pomagają kontrolować zmiany. Historia commitów jest dowodem czasu publikacji; sam hash nie jest zewnętrznym znacznikiem czasu.
Brak prognozy nie jest liczony jako nietrafiony typ. Nie zmieniamy silnika produkcyjnego.
Wyniki nie mierzą ROI. Mała próba nie rozstrzyga przewagi modelu.

## Błędy pobierania


## Pominięte w bieżącym uruchomieniu

