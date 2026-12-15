# AGENTS.md — ELNIVO WWW

## 1. Obowiązujące instrukcje

Projekt stosuje Software Development Workflow
w wersji 1.0.0.

Przed rozpoczęciem zadania zapoznaj się z:
- SOFTWARE_DEVELOPMENT_WORKFLOW.md
- PROJECT_CONTEXT.md
- ROADMAP.md
- README.md

Brak wymaganych instrukcji lub ich sprzeczność
zgłoś właścicielowi przed wykonaniem zmian.

## 2. Charakter projektu

ELNIVO WWW jest rozwijanym iteracyjnie serwisem
internetowym marki usług automatyzacji i integracji.

Stosuj Minimum Viable Complexity.

Aktualny stos technologiczny:
- HTML
- CSS
- JavaScript
- GitHub Pages

Zmiana architektury wymaga uzasadnienia
i akceptacji właściciela.

## 3. Wymagania projektowe

- Responsywność.
- Dostępność cyfrowa.
- Wydajność.
- Bezpieczeństwo.
- Czytelność kodu.
- Poprawność metadanych i SEO.
- Minimalizacja zależności.
- Spójność komunikacji i identyfikacji marki.

Nie wprowadzaj fikcyjnych klientów, opinii,
referencji, wdrożeń ani wyników biznesowych.

Nie przedstawiaj planowanych usług jako
już dostępnych bez zgody właściciela.

## 4. Strategia Git

Gałąź main jest gałęzią produkcyjną.

Projekt jest obecnie rozwijany jednoosobowo.

Proste zmiany niskiego ryzyka można realizować
bezpośrednio na aktualnym main.

Osobne gałęzie i Pull Request stosuj, gdy
uzasadnia to ryzyko, złożoność, eksperymentalny
charakter zmian lub potrzeba izolacji.

Dla osobnych gałęzi stosuj prefiksy:
- feature/
- fix/
- docs/
- refactor/
- chore/

Integracja zmian następuje po niezależnym review
i jawnej autoryzacji właściciela.

Push do main uruchamia publikację GitHub Pages.
Autoryzacja integracji musi uwzględniać publikację.

Do obsługi GitHub preferuj gh CLI,
jeżeli jest dostępne i uzasadnione operacyjnie.

Po integracji uporządkuj lokalne repozytorium
w ramach autoryzowanego zakresu.

## 5. Bezpieczeństwo

Nie umieszczaj sekretów, danych klientów,
poświadczeń ani poufnych informacji biznesowych
w repozytorium.

Dokumenty repozytorium traktuj jako potencjalnie
publiczne.

Nie zmieniaj konfiguracji DNS, hostingu,
domeny ani publikacji bez osobnej autoryzacji.

## 6. Kontrola jakości

Zakres testów dostosuj do rodzaju zmiany.

Zmiany funkcjonalne powinny uwzględniać:
- działanie strony;
- responsywność;
- nawigację;
- obsługę klawiaturą;
- regresje funkcjonalne;
- poprawność odnośników.

Raportuj rzeczywiście wykonane kontrole.

Nie przedstawiaj implementacji ani integracji Git
jako potwierdzonego wdrożenia produkcyjnego.

## 7. Aktualizacja kontekstu

Po zakończeniu istotnej iteracji aktualizuj
PROJECT_CONTEXT.md i odpowiednią część ROADMAP.md
w ramach zaakceptowanego zakresu.
