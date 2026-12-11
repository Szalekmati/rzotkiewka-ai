# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-12-11T23:32:32.793265Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 109.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 88 | 51.14% | 0.62048 | 1.03620 |
| Razem | v22_lab | 88 | 52.27% | 0.61808 | 1.03169 |
| bl1 | v21 | 28 | 46.43% | 0.66754 | 1.10046 |
| bl1 | v22_lab | 28 | 46.43% | 0.66172 | 1.09065 |
| bl2 | v21 | 29 | 48.28% | 0.62670 | 1.04453 |
| bl2 | v22_lab | 29 | 48.28% | 0.62447 | 1.04113 |
| bl3 | v21 | 31 | 58.06% | 0.57214 | 0.97035 |
| bl3 | v22_lab | 31 | 61.29% | 0.57269 | 0.96961 |

Wyłączone po zmianie terminu lub drużyn: 0.

Parametry LAB pochodzą z kalibracji 2024/25. Bez ponownego dopasowywania.
Rozliczenia wymagają zaakceptowanego wyniku i minimum 3 h od rozpoczęcia.
Korekty wyników są dopisywane jako nowe obserwacje; raport używa najnowszej.
Kopie wejść i skróty pomagają kontrolować zmiany. Historia commitów jest dowodem czasu publikacji; sam hash nie jest zewnętrznym znacznikiem czasu.
Brak prognozy nie jest liczony jako nietrafiony typ. Nie zmieniamy silnika produkcyjnego.
Wyniki nie mierzą ROI. Mała próba nie rozstrzyga przewagi modelu.

## Błędy pobierania


## Pominięte w bieżącym uruchomieniu

