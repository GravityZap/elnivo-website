# PROJECT_CONTEXT.md — ELNIVO WWW

## 1. Cel projektu

Rozwój profesjonalnego serwisu internetowego
marki ELNIVO, związanej z automatyzacją procesów,
integracją systemów oraz wykorzystaniem AI.

Docelowe funkcje serwisu:
- budowanie wiarygodności marki;
- prezentacja oferty;
- komunikowanie wartości biznesowej;
- demonstracja możliwości rozwiązań;
- edukacja potencjalnych klientów;
- pozyskiwanie kontaktów biznesowych.

## 2. Status projektu

Data aktualizacji: 2026-12-15

Faza: rozwój przedkomercyjny.

Pierwsza wersja serwisu została opublikowana.

Opublikowana wersja funkcjonalna: V0.1.
Rozwijana iteracja: V0.2.

Numeracja roadmapy nie oznacza istniejących
tagów ani wydań Git.

Strona nie posiada obecnie aktywnego
kanału kontaktowego ani systemu zamówień.

## 3. Architektura

Frontend:
- HTML
- CSS
- JavaScript

Hosting:
- GitHub Pages

Domena produkcyjna:
- https://elnivo.pl

Repozytorium:
- GravityZap/elnivo-website

Publikacja:
- gałąź main;
- katalog główny repozytorium.

Brak backendu, bazy danych i zależności pakietowych.

## 4. Decyzje projektowe

- Rozwój iteracyjny.
- Minimum Viable Complexity.
- Zachowanie obecnego stosu technologicznego
  do czasu wystąpienia uzasadnionej potrzeby zmiany.
- Brak fikcyjnych referencji i wdrożeń.
- Zgodność treści z rzeczywistym statusem marki.
- Rozwój WWW równolegle z rozwojem oferty.

## 5. Stan techniczny

Audyt z 2026-12-15 potwierdził:
- synchronizację main z origin/main;
- poprawne działanie DNS;
- publikację GitHub Pages;
- dostępność strony przez HTTPS;
- przekierowanie www do domeny głównej.

Wymuszanie HTTPS zostało zweryfikowane.
Wszystkie cztery warianty adresu prowadzą do
https://elnivo.pl/ z poprawną walidacją TLS.

WWW-002 zakończono przez merge PR #1.
Merge commit: 53f1dfc.
Właściciel potwierdził zakończenie publikacji.

WWW-003: zakończono ocenę wizualną widoków
mobilnych i desktopowych.

WWW-004A zakończono 2026-12-15.
Commit: e4eeabf23a0bdc79a77371c748e1547647e52d99.
GitHub Pages: built; HTML, CSS i JavaScript
zgodne bajtowo z commitem (SHA-256).
Właściciel potwierdził testy lokalne.

WWW-004B zakończono 2026-12-15.
Commit: 4013df182158504b6874eb4e6f05dd8965e621be.
Właściciel potwierdził sześć kontroli lokalnych.
Walidacja produkcyjna o 10:13:45 CET: GitHub Pages built,
HTTPS i zgodność bajtowa HTML, CSS i JavaScript z commitem PASS.

WWW-004C zakończono 2026-12-15.
Rozwiązania autorskie — ELNIVO Business Inbox.

Status: pierwotna implementacja i review zakończone; właściciel
potwierdził siedem kontroli lokalnych (7/7 PASS) 2026-12-15.
WWW-004C-FIX01 v2: korekta komunikacji korzyści i docelowego
modelu (wiadomość, automatyzacja, AI i decyzja człowieka)
zakończona; niezależne review statyczne PASS.
Właściciel potwierdził ponowną akceptację zmienionej sekcji
(6/6 PASS) 2026-12-15.
WWW-004C-FIX02: korekta redakcyjna nagłówka sekcji
„Rozwiązania autorskie”, podtytułu i wprowadzenia zakończona;
niezależne review statyczne PASS. Właściciel potwierdził
kontrolę lokalną na desktopie i mobile (2/2 PASS) 2026-12-15.
Commit: 0dc1c18b3059b62b74d951b7e7bc9826d4cb81a7.
Walidacja produkcyjna o 11:33:55 CET: GitHub Pages built,
HTTPS i zgodność bajtowa HTML, CSS i JavaScript z commitem PASS.
Wszystkie akceptacje lokalne: 15/15 PASS.

Opis oparto na wizji produktu i dostępnych raportach rozwoju
Business Inbox z 2026-12-14. Potwierdzony fundament lokalny;
integracja poczty i pełny scenariusz zapytania ofertowego
pozostają w rozwoju. Nie deklarować dostępności komercyjnej.
Dokumenty kierunkowe nie są dowodem implementacji funkcji.

Weryfikacja domeny w GitHub Pages — zabezpieczenie przed
przejęciem domeny (domain takeover): zadanie otwarte.
Według właściciela rekord TXT został dodany w Hostido;
weryfikacja w GitHub nie została jeszcze potwierdzona.

## 6. Znane ograniczenia

- Pełny audyt dostępności pozostaje otwarty.
  Wcześniejsze review wskazało przypadek utraty fokusu
  przy zmianie breakpointu; brak niezależnego retestu.
- Brak automatycznej walidacji.
- Metadane Open Graph wymagają weryfikacji.
- Brak testów responsywności w innych silnikach
  niż Chromium.
- Brak aktywnego kanału kontaktowego.

## 7. Aktualne zadanie

WWW-004D:
Wiarygodność marki — zasady projektowe i doświadczenie twórcy.

Status: implementacja lokalna i niezależne review zakończone.
Właściciel potwierdził sześć kontroli lokalnych (6/6 PASS)
2026-12-15.
Integracja wymaga jawnej autoryzacji; publikacja i walidacja
produkcyjna pozostają otwarte.

Zakres:
- rozbudowa filozofii ELNIVO o sześć zasad projektowych;
- przedstawienie twórcy i rzeczywistych kompetencji zawodowych;
- trzy bloki wartości biznesowej wynikającej z doświadczenia;
- bez odnośników zewnętrznych, zdjęcia, zmian nawigacji,
  Business Inbox, statusu marki i infrastruktury.

ELNIVO pozostaje niezależną marką w fazie przedkomercyjnej.
Audyt i rozwój portfolio zawodowego oraz aktualizacja profilu
LinkedIn są odrębnymi inicjatywami. Powiązanie wizerunkowe
serwisów nastąpi po ich akceptacji; odnośniki wymagają odrębnej
zgody. W przyszłości dowody biznesowe powinny opierać się na
zmierzonych wynikach własnych rozwiązań i wdrożeń.

## 8. Następne zadanie

Po walidacji WWW-004D: podstawowa walidacja techniczna,
następnie weryfikacja SEO i Open Graph.

Zakres kolejnych zmian wymaga akceptacji.

## 9. Standard pracy

Software Development Workflow 1.0.0.

Instrukcje specyficzne dla projektu: AGENTS.md.
Plan rozwoju: ROADMAP.md.
