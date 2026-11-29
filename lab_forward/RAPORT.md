# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-11-29T16:57:30.626308Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 83.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 51 | 58.82% | 0.56041 | 0.94962 |
| Razem | v22_lab | 51 | 60.78% | 0.56498 | 0.95577 |
| bl1 | v21 | 15 | 53.33% | 0.61689 | 1.02373 |
| bl1 | v22_lab | 15 | 53.33% | 0.61899 | 1.02706 |
| bl2 | v21 | 18 | 55.56% | 0.56213 | 0.95389 |
| bl2 | v22_lab | 18 | 55.56% | 0.57027 | 0.96522 |
| bl3 | v21 | 18 | 66.67% | 0.51161 | 0.88360 |
| bl3 | v22_lab | 18 | 72.22% | 0.51469 | 0.88693 |

Wyłączone po zmianie terminu lub drużyn: 0.

Parametry LAB pochodzą z kalibracji 2024/25. Bez ponownego dopasowywania.
Rozliczenia wymagają zaakceptowanego wyniku i minimum 3 h od rozpoczęcia.
Korekty wyników są dopisywane jako nowe obserwacje; raport używa najnowszej.
Kopie wejść i skróty pomagają kontrolować zmiany. Historia commitów jest dowodem czasu publikacji; sam hash nie jest zewnętrznym znacznikiem czasu.
Brak prognozy nie jest liczony jako nietrafiony typ. Nie zmieniamy silnika produkcyjnego.
Wyniki nie mierzą ROI. Mała próba nie rozstrzyga przewagi modelu.

## Błędy pobierania


## Pominięte w bieżącym uruchomieniu

