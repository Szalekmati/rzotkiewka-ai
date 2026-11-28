# RZOTKIEWKA ONE

Prostota, przejrzystość, technologia.

## Interfejs
- Domyślnie centrum meczowe z wyborem Dzisiaj / Jutro / Wyniki według Europe/Warsaw.
- Cztery docelowe sekcje: Start, Mecze, Wyniki, Więcej. Istniejące funkcje pozostają dostępne; konto dopiero po wdrożeniu autoryzacji.
- Karta: liga, czas, drużyny, status, rozkład 1X2, źródło i czas prognozy. Szczegóły na żądanie.
- Raporty techniczne i LAB dostępne w sekcji Więcej; żadnych zmian modeli.
- Brak danych oznacza brak danych, nie zero ani sztuczną prognozę. Odróżniać prognozy zapisane przed meczem od szacunków bieżących.
- Historia pokazuje wszystkie wyniki i liczebność próby. Bez obietnic zysku.
- Bez nowych płatnych usług, zewnętrznych grafik i zależności.

## Kryteria odbioru
1. Brak przewijania poziomego przy 320, 390, 768, 1440 px; tabele mogą przewijać się wewnątrz kontenera.
2. Nawigacja klawiaturą, widoczny focus, cele dotykowe min. 44 px, kontrast WCAG AA do weryfikacji.
3. Każda dotychczasowa zakładka i filtr dostępne; działają także linki bezpośrednie i historia przeglądarki.
4. Testy stanów: ładowanie, pusta lista, błąd API, dane nieaktualne, rozliczony mecz.
5. Porównanie danych i logiki z main; testy przeglądarkowe pełnej strony, nie tylko makiety.
6. STOP publikacji do czasu zaliczenia testów i akceptacji wyglądu.

## Kolejność
Najpierw uproszczona nawigacja i hierarchia treści, następnie karty, potem raporty i testy. Herby tylko po potwierdzeniu praw. Dokument jest specyfikacją, nie potwierdzeniem implementacji.
