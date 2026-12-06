# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-12-06T20:52:26.797971Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 107.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 83 | 51.81% | 0.61607 | 1.02924 |
| Razem | v22_lab | 83 | 53.01% | 0.61567 | 1.02806 |
| bl1 | v21 | 27 | 48.15% | 0.64793 | 1.06916 |
| bl1 | v22_lab | 27 | 48.15% | 0.64431 | 1.06354 |
| bl2 | v21 | 27 | 51.85% | 0.60423 | 1.01470 |
| bl2 | v22_lab | 27 | 51.85% | 0.60761 | 1.01991 |
| bl3 | v21 | 29 | 55.17% | 0.59744 | 1.00561 |
| bl3 | v22_lab | 29 | 58.62% | 0.59652 | 1.00262 |

Wyłączone po zmianie terminu lub drużyn: 0.

Parametry LAB pochodzą z kalibracji 2024/25. Bez ponownego dopasowywania.
Rozliczenia wymagają zaakceptowanego wyniku i minimum 3 h od rozpoczęcia.
Korekty wyników są dopisywane jako nowe obserwacje; raport używa najnowszej.
Kopie wejść i skróty pomagają kontrolować zmiany. Historia commitów jest dowodem czasu publikacji; sam hash nie jest zewnętrznym znacznikiem czasu.
Brak prognozy nie jest liczony jako nietrafiony typ. Nie zmieniamy silnika produkcyjnego.
Wyniki nie mierzą ROI. Mała próba nie rozstrzyga przewagi modelu.

## Błędy pobierania


## Pominięte w bieżącym uruchomieniu

