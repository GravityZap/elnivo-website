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

Weryfikacja własności domeny na poziomie
konta GitHub nie została jeszcze potwierdzona.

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

WWW-004A:
Czytelność, dostępność i fundament UX.

Status na etapie przygotowania integracji:
implementacja i FIX01 zakończone, review wykonane,
właściciel potwierdził sześć kontroli lokalnych.
Integracja wymaga jawnej autoryzacji,
a publikacja osobnej weryfikacji.

Zakres:
- poprawa typografii i kontrastu;
- responsywność i odstępy;
- progressive enhancement nawigacji;
- obsługa klawiatury;
- aktualizacja strategii Git.

## 8. Następne zadanie

Po walidacji WWW-004A:

WWW-004B:
Komunikacja biznesowa i przykłady zastosowań.

Kolejne planowane obszary:
- WWW-004C: prezentacja rozwijanych rozwiązań;
- WWW-004D: wiarygodność marki.

Zakres kolejnych zmian wymaga akceptacji.

## 9. Standard pracy

Software Development Workflow 1.0.0.

Instrukcje specyficzne dla projektu: AGENTS.md.
Plan rozwoju: ROADMAP.md.
