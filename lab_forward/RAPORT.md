# RZOTKIEWKA — test przedmeczowy 2.1 / 2.2 LAB

Ostatnia obserwacja UTC: 2026-12-09T15:26:22.091596Z

Prognozy: 162–168 godzin przed meczem. Pierwszy zapis jest niezmienny.
Ten protokół różni się od retrospektywnego testu dokładnie 168 h przed meczem.

Zapisane pary prognoz: 107.

| Liga | Model | Rozliczone | Trafność | Brier ↓ | Log loss ↓ |
|---|---|---:|---:|---:|---:|
| Razem | v21 | 84 | 52.38% | 0.61066 | 1.02170 |
| Razem | v22_lab | 84 | 53.57% | 0.61058 | 1.02100 |
| bl1 | v21 | 27 | 48.15% | 0.64793 | 1.06916 |
| bl1 | v22_lab | 27 | 48.15% | 0.64431 | 1.06354 |
| bl2 | v21 | 27 | 51.85% | 0.60423 | 1.01470 |
| bl2 | v22_lab | 27 | 51.85% | 0.60761 | 1.01991 |
| bl3 | v21 | 30 | 56.67% | 0.58290 | 0.98528 |
| bl3 | v22_lab | 30 | 60.00% | 0.58289 | 0.98368 |

Wyłączone po zmianie terminu lub drużyn: 0.

Parametry LAB pochodzą z kalibracji 2024/25. Bez ponownego dopasowywania.
Rozliczenia wymagają zaakceptowanego wyniku i minimum 3 h od rozpoczęcia.
Korekty wyników są dopisywane jako nowe obserwacje; raport używa najnowszej.
Kopie wejść i skróty pomagają kontrolować zmiany. Historia commitów jest dowodem czasu publikacji; sam hash nie jest zewnętrznym znacznikiem czasu.
Brak prognozy nie jest liczony jako nietrafiony typ. Nie zmieniamy silnika produkcyjnego.
Wyniki nie mierzą ROI. Mała próba nie rozstrzyga przewagi modelu.

## Błędy pobierania

bl1: HTTP Error 503: Service Unavailable
bl2: The read operation timed out
bl3: The read operation timed out

## Pominięte w bieżącym uruchomieniu

