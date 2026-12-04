# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-12-04T11:18:26.645026Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 84.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 56 | 53.57% | 0.59357 | 0.99663 |
| Razem | v22_lab | 56 | 55.36% | 0.59411 | 0.99655 |
| bl1 | v21 | 18 | 44.44% | 0.67053 | 1.09895 |
| bl1 | v22_lab | 18 | 44.44% | 0.66503 | 1.09166 |
| bl2 | v21 | 18 | 55.56% | 0.56213 | 0.95389 |
| bl2 | v22_lab | 18 | 55.56% | 0.57027 | 0.96522 |
| bl3 | v21 | 20 | 60.00% | 0.55260 | 0.94301 |
| bl3 | v22_lab | 20 | 65.00% | 0.55173 | 0.93914 |

Wyłączone po zmianie terminu lub drużyn: 0.

Parametry LAB pochodzą z kalibracji 2024/25. Bez ponownego dopasowywania.
Rozliczenia wymagają zaakceptowanego wyniku i minimum 3 h od rozpoczęcia.
Korekty wyników są dopisywane jako nowe obserwacje; raport używa najnowszej.
Kopie wejść i skróty pomagają kontrolować zmiany. Historia commitów jest dowodem czasu publikacji; sam hash nie jest zewnętrznym znacznikiem czasu.
Brak prognozy nie jest liczony jako nietrafiony typ. Nie zmieniamy silnika produkcyjnego.
Wyniki nie mierzą ROI. Mała próba nie rozstrzyga przewagi modelu.

## Błędy pobierania

bl1: <urlopen error timed out>
bl2: <urlopen error timed out>
bl3: <urlopen error timed out>

## Pominięte w bieżącym uruchomieniu

