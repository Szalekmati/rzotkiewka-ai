# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-12-05T13:21:51.646956Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 96.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 60 | 55.00% | 0.58657 | 0.98701 |
| Razem | v22_lab | 60 | 56.67% | 0.58668 | 0.98621 |
| bl1 | v21 | 19 | 47.37% | 0.64089 | 1.05738 |
| bl1 | v22_lab | 19 | 47.37% | 0.63721 | 1.05300 |
| bl2 | v21 | 20 | 55.00% | 0.58231 | 0.98265 |
| bl2 | v22_lab | 20 | 55.00% | 0.58642 | 0.98745 |
| bl3 | v21 | 21 | 61.90% | 0.54148 | 0.92748 |
| bl3 | v22_lab | 21 | 66.67% | 0.54121 | 0.92460 |

Wyłączone po zmianie terminu lub drużyn: 0.

Parametry LAB pochodzą z kalibracji 2024/25. Bez ponownego dopasowywania.
Rozliczenia wymagają zaakceptowanego wyniku i minimum 3 h od rozpoczęcia.
Korekty wyników są dopisywane jako nowe obserwacje; raport używa najnowszej.
Kopie wejść i skróty pomagają kontrolować zmiany. Historia commitów jest dowodem czasu publikacji; sam hash nie jest zewnętrznym znacznikiem czasu.
Brak prognozy nie jest liczony jako nietrafiony typ. Nie zmieniamy silnika produkcyjnego.
Wyniki nie mierzą ROI. Mała próba nie rozstrzyga przewagi modelu.

## Błędy pobierania


## Pominięte w bieżącym uruchomieniu

