# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-12-19T06:53:38.291771Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 125.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 109 | 53.21% | 0.60565 | 1.01259 |
| Razem | v22_lab | 109 | 53.21% | 0.60388 | 1.00917 |
| bl1 | v21 | 32 | 43.75% | 0.66949 | 1.10212 |
| bl1 | v22_lab | 32 | 43.75% | 0.66420 | 1.09345 |
| bl2 | v21 | 36 | 50.00% | 0.61301 | 1.02149 |
| bl2 | v22_lab | 36 | 50.00% | 0.61211 | 1.01916 |
| bl3 | v21 | 41 | 63.41% | 0.54935 | 0.93490 |
| bl3 | v22_lab | 41 | 63.41% | 0.54959 | 0.93461 |

Wyłączone po zmianie terminu lub drużyn: 0.

Parametry LAB pochodzą z kalibracji 2024/25. Bez ponownego dopasowywania.
Rozliczenia wymagają zaakceptowanego wyniku i minimum 3 h od rozpoczęcia.
Korekty wyników są dopisywane jako nowe obserwacje; raport używa najnowszej.
Kopie wejść i skróty pomagają kontrolować zmiany. Historia commitów jest dowodem czasu publikacji; sam hash nie jest zewnętrznym znacznikiem czasu.
Brak prognozy nie jest liczony jako nietrafiony typ. Nie zmieniamy silnika produkcyjnego.
Wyniki nie mierzą ROI. Mała próba nie rozstrzyga przewagi modelu.

## Błędy pobierania


## Pominięte w bieżącym uruchomieniu

