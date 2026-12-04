const catalog = [
  [
    "Praca",
    "Organizator dnia",
    "Rano tracę czas na pocztę i kalendarz.",
    "W dni robocze o 7:00 przejrzyj kalendarz i pocztę. Wskaż trzy priorytety, terminy i konflikty.",
    "Poranny brief",
    "Poczta i kalendarz"
  ],
  [
    "Praca",
    "Niedokończone sprawy",
    "Zapominam o zobowiązaniach.",
    "Co piątek porównuj listę otwartych spraw z ustaleniami. Wskaż zaległości i następny krok.",
    "Lista zobowiązań",
    "Zadania i notatki"
  ],
  [
    "Praca",
    "Przygotowanie spotkań",
    "Szukam dawnych ustaleń przed spotkaniem.",
    "Przed spotkaniami przygotuj brief: cel, historia, otwarte kwestie i pytania.",
    "Brief spotkania",
    "Kalendarz, poczta, dokumenty"
  ],
  [
    "Praca",
    "Asystent poczty",
    "Ważne wiadomości giną w skrzynce.",
    "Codziennie wskaż wiadomości wymagające odpowiedzi i terminy; przygotuj szkice odpowiedzi.",
    "Lista pilnych wiadomości",
    "Poczta"
  ],
  [
    "Praca",
    "Kontroler kalendarza",
    "Spotkania kolidują ze sobą.",
    "Regularnie sprawdzaj konflikty, przerwy i czas przygotowania; proponuj korekty.",
    "Alert o konflikcie",
    "Kalendarz"
  ],
  [
    "Biznes",
    "Koordynator projektów",
    "Statusy są rozproszone.",
    "Co piątek porównuj status projektów z poprzednim raportem. Wskaż blokady, właścicieli i terminy.",
    "Raport operacyjny",
    "Rejestr projektów"
  ],
  [
    "Biznes",
    "Radar szans",
    "Nowe możliwości umykają.",
    "Co tydzień wyszukuj przetargi, potrzeby klientów i partnerów w mojej branży; oceń dopasowanie i termin.",
    "Lista szans",
    "Publiczne źródła"
  ],
  [
    "Biznes",
    "Kontroler należności",
    "Faktury bywają przeoczone.",
    "Co tydzień porównuj zakończone zlecenia z rejestrem faktur; wskaż braki, zaległości i przygotuj szkice przypomnień.",
    "Rejestr braków",
    "Rejestry zleceń i faktur"
  ],
  [
    "Biznes",
    "Monitor przepisów",
    "Zmiany regulacyjne zaskakują.",
    "Co tydzień sprawdzaj oficjalne źródła dla mojej branży; podaj zmianę, datę wejścia i pytania do specjalisty.",
    "Alert regulacyjny",
    "Oficjalne źródła"
  ],
  [
    "Biznes",
    "Kontroler budżetu",
    "Koszty przekraczają plan.",
    "Co miesiąc porównuj udostępnione wydatki z budżetem; wskaż odchylenia i braki danych.",
    "Raport odchyleń",
    "Arkusz budżetu"
  ],
  [
    "Marketing",
    "Kontakty handlowe",
    "Klienci czekają na odpowiedź.",
    "W dni robocze sprawdzaj otwarte rozmowy i CRM; wskaż zaległe kontakty i przygotuj szkice follow-up.",
    "Lista kontaktów",
    "CRM i poczta"
  ],
  [
    "Marketing",
    "Monitoring konkurencji",
    "Zmiany ofert umykają.",
    "Co tydzień porównuj ceny, produkty i komunikację wskazanych konkurentów z poprzednim raportem.",
    "Raport zmian",
    "Strony konkurentów"
  ],
  [
    "Marketing",
    "Kalendarz publikacji",
    "Publikuję nieregularnie.",
    "Co tydzień proponuj treści na podstawie poprzednich publikacji, aktualności i potrzeb odbiorców.",
    "Plan publikacji",
    "Archiwum treści"
  ],
  [
    "Marketing",
    "Opinie klientów",
    "Problemy klientów są rozproszone.",
    "Co tydzień grupuj opinie i zgłoszenia; wskaż częste problemy oraz przykłady.",
    "Lista usprawnień",
    "Opinie i zgłoszenia"
  ],
  [
    "Marketing",
    "Premiera produktu",
    "Materiały nie nadążają za produktem.",
    "Regularnie porównuj zakres produktu z planem premiery; wskazuj opisy i instrukcje do aktualizacji.",
    "Lista zmian",
    "Dokumentacja produktu"
  ],
  [
    "Edukacja",
    "Nauczyciel języka",
    "Ćwiczenia nie uwzględniają postępów.",
    "Codziennie przygotuj ćwiczenie dopasowane do moich błędów i poziomu; co tydzień oceń postęp.",
    "Adaptacyjne ćwiczenia",
    "Historia ćwiczeń"
  ],
  [
    "Edukacja",
    "Aktualizacja kursów",
    "Lekcje się dezaktualizują.",
    "Co tydzień sprawdzaj oficjalne aktualizacje narzędzi; porównaj z udostępnionymi lekcjami i wskaż fragmenty do poprawy.",
    "Lista aktualizacji",
    "Dokumentacja i materiały"
  ],
  [
    "Edukacja",
    "Kurator wiedzy",
    "Nie wracam do zapisanych artykułów.",
    "Co tydzień porządkuj udostępnione materiały; wskaż trzy wnioski i praktyczne zastosowania.",
    "Przegląd wiedzy",
    "Notatki i linki"
  ],
  [
    "Edukacja",
    "Przygotowanie egzaminu",
    "Trudno powtarzać słabsze tematy.",
    "Ułóż plan do egzaminu; po każdym teście zapisz błędy i dostosuj powtórki.",
    "Plan nauki",
    "Zakres egzaminu i wyniki"
  ],
  [
    "Edukacja",
    "Rozwój zawodowy",
    "Nie wiem, które kompetencje rozwijać.",
    "Co miesiąc analizuj oferty pracy dla wybranej roli; porównaj wymagania z moimi kompetencjami.",
    "Lista luk i ćwiczeń",
    "Oferty i profil"
  ],
  [
    "Finanse i zakupy",
    "Kontrola rachunków",
    "Nie zauważam podwyżek.",
    "Co miesiąc porównuj udostępnione rachunki z poprzednimi; wskaż nowe opłaty, podwyżki i alternatywy.",
    "Raport kosztów",
    "Rachunki"
  ],
  [
    "Finanse i zakupy",
    "Łowca okazji",
    "Sprawdzanie cen zabiera czas.",
    "Sprawdzaj ceny wskazanego produktu dwa razy w tygodniu; powiadom o ofercie poniżej progu z dostawą.",
    "Alert cenowy",
    "Strony sklepów"
  ],
  [
    "Finanse i zakupy",
    "Ceny po zakupie",
    "Produkt tanieje po zakupie.",
    "W okresie obowiązywania warunków zwrotu lub gwarancji ceny monitoruj zakupiony produkt; sprawdź regulamin.",
    "Możliwy zwrot różnicy",
    "Dowód zakupu i regulamin"
  ],
  [
    "Finanse i zakupy",
    "Subskrypcje",
    "Nieużywane usługi odnawiają się.",
    "Co miesiąc zestaw opłaty i terminy odnowienia z udostępnionych rachunków; wskaż usługi do oceny.",
    "Rejestr subskrypcji",
    "Rachunki"
  ],
  [
    "Finanse i zakupy",
    "Budżet domowy",
    "Trudno zauważyć wzrost wydatków.",
    "Co miesiąc porównuj udostępnione kategorie wydatków i budżet; wskaż nietypowe koszty.",
    "Raport budżetu",
    "Zestawienie wydatków"
  ],
  [
    "Rodzina",
    "Rodzinny kalendarz",
    "Terminy są w wielu miejscach.",
    "Co niedzielę zestaw dostępne wydarzenia i obowiązki; wskaż konflikty i rzeczy do przygotowania.",
    "Plan tygodnia",
    "Kalendarze i notatki"
  ],
  [
    "Rodzina",
    "Komunikacja ze szkołą",
    "Łatwo przeoczyć komunikat.",
    "Analizuj udostępnione komunikaty szkolne; wyodrębniaj terminy i rzeczy do przygotowania; przypominaj z wyprzedzeniem.",
    "Lista obowiązków",
    "Komunikaty placówki"
  ],
  [
    "Rodzina",
    "Opiekun domu i auta",
    "Zapominam o serwisach.",
    "Co miesiąc sprawdzaj harmonogram serwisowy na podstawie dokumentacji i historii; przypominaj o terminach.",
    "Plan konserwacji",
    "Instrukcje i historia"
  ],
  [
    "Rodzina",
    "Planowanie posiłków",
    "Codziennie wymyślam menu.",
    "Co tydzień proponuj jadłospis i listę zakupów według preferencji i zapasów.",
    "Menu i zakupy",
    "Preferencje i zapasy"
  ],
  [
    "Rodzina",
    "Atrakcje weekendowe",
    "Brakuje pomysłów na weekend.",
    "W czwartek wyszukuj trzy atrakcje w wybranej okolicy; sprawdzaj wiek, pogodę, cenę i godziny.",
    "Trzy propozycje",
    "Strony organizatorów"
  ],
  [
    "Podróże",
    "Monitoring lotów",
    "Ceny biletów zmieniają się.",
    "Regularnie sprawdzaj trasę i daty; porównaj pełną cenę z bagażem i powiadom poniżej budżetu.",
    "Alert lotniczy",
    "Publiczne oferty"
  ],
  [
    "Podróże",
    "Przygotowanie wyjazdu",
    "Potwierdzenia są rozproszone.",
    "Aktualizuj listę rezerwacji, odpraw i dokumentów na podstawie udostępnionych potwierdzeń.",
    "Checklista wyjazdu",
    "Potwierdzenia"
  ],
  [
    "Podróże",
    "Poszukiwanie mieszkania",
    "Dobre oferty szybko znikają.",
    "Regularnie wyszukuj mieszkania według lokalizacji, metrażu i budżetu; porównuj ceny i unikaj duplikatów.",
    "Lista nowych ofert",
    "Portale nieruchomości"
  ],
  [
    "Podróże",
    "Przeprowadzka",
    "Formalności są współzależne.",
    "Co tydzień aktualizuj plan przeprowadzki i zależności między zadaniami; sprawdzaj formalności w oficjalnych źródłach.",
    "Harmonogram i ryzyka",
    "Dokumenty i urzędy"
  ],
  [
    "Podróże",
    "Organizacja wydarzenia",
    "Mam wiele terminów i potwierdzeń.",
    "Regularnie sprawdzaj plan wydarzenia, budżet i potwierdzenia; wskaż brakujące decyzje.",
    "Status gotowości",
    "Plan i rezerwacje"
  ],
  [
    "Technologia",
    "Rozwój aplikacji",
    "Pomysły i błędy nie mają priorytetów.",
    "Co tydzień grupuj błędy i pomysły; proponuj priorytety i plan testów, deleguj do Codex tylko jeśli dostępne i zatwierdzone.",
    "Lista prac",
    "Repozytorium i zgłoszenia"
  ],
  [
    "Technologia",
    "Monitoring AI",
    "Nowości pojawiają się szybko.",
    "Co tydzień sprawdzaj oficjalne informacje o używanych narzędziach AI; podaj istotne zmiany i zastosowania.",
    "Raport nowości",
    "Oficjalna dokumentacja"
  ],
  [
    "Technologia",
    "Dokumentacja",
    "Instrukcje nie nadążają za projektem.",
    "Co tydzień porównuj dokumentację z aktualnym stanem projektu; proponuj poprawki i zaznacz niepewność.",
    "Lista aktualizacji",
    "Dokumentacja i zmiany"
  ],
  [
    "Technologia",
    "Zgłoszenia użytkowników",
    "Trudno zauważyć wspólne problemy.",
    "Co tydzień grupuj zgłoszenia według problemu, częstości i wpływu na użytkownika.",
    "Priorytety poprawek",
    "Zgłoszenia"
  ],
  [
    "Technologia",
    "Audyt procesów",
    "Powtarzalna praca nie jest usprawniana.",
    "Co miesiąc analizuj udostępnione rejestry pracy; wskaż trzy czynności do uproszczenia i pomiar efektu.",
    "Plan usprawnień",
    "Rejestry pracy"
  ]
];
