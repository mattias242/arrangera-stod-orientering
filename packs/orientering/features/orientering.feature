# language: sv
Egenskap: Paket för orientering
  Utkast. Alla uppgifter är märkta som antaganden tills de verifierats mot SOFT:s dokument.

  Scenario: Orienteringspaketet är giltigt
    Så har orienteringspaketet inga valideringsfel

  Scenario: Bankontrollant föreslås inte vid närtävling
    Givet en närtävling i orientering
    Så föreslås inte bankontrollant
    Men vid en distriktstävling föreslås bankontrollant

  Scenario: Nattuppgifter gäller bara nattorientering
    Givet en tävling som inte är natt
    Så finns inga uppgifter om nattkontroller

  Scenario: Växlingsansvarig finns bara vid stafett
    Så finns växlingsansvarig vid stafett men inte vid medeldistans

  Scenario: Varje uppgift har en källa och märks som antagande
    Så har varje uppgift i orienteringspaketet en källa
    Och uppgifter som inte är verifierade är märkta som antaganden

  Scenario: Alla ute ur skogen
    Givet en tävling i orientering
    Så har mål och tidtagning en uppgift att kontrollera att alla löpare är i mål

  Scenario: Arrangören anger system för karta, banläggning och tävlingsadministration
    Så kan arrangören välja kartprogram, banläggningsprogram och tävlingsadministration
    Och MeOS och OLA finns att välja för tävlingsadministration

  Scenario: Uppgifter för tävlingsadministrationen följer valt system
    Givet en tävling som administreras i MeOS
    Så finns en uppgift att lägga upp tävlingen i MeOS
    Och ingen uppgift om OLA

  Scenario: Tävlingsadministrationen är en egen roll
    Så finns rollen tävlingsadministration i orienteringspaketet
    Och uppgiften att lägga upp tävlingen i MeOS ligger hos tävlingsadministrationen

  Scenario: SOFT:s fyra checklistor är källor till uppgifterna
    Så finns uppgifter från checklistorna för tävlingsledare, banläggare, tävlingsadministratör och kommunikation

  Scenario: Kommunikationsansvarig föreslås inte vid närtävling
    Givet en närtävling i orientering
    Så föreslås inte marknads- och kommunikationsansvarig
    Men vid en distriktstävling föreslås marknads- och kommunikationsansvarig

  Scenario: Snättringe SK:s guider länkas till SOFT:s filarea
    Så har uppgifter från Snättringe SK:s guider en länk till guiden hos SOFT

  Scenario: Banläggaren får sprintreglerna att läsa vid sprint
    Givet en sprinttävling i orientering
    Så finns de särskilda sprintreglerna i banläggarens läslista
    Men inte vid en medeldistans

  Scenario: Kontrollmarkeringar hängs ut i god tid före en vårtävling
    Så har banläggaren en uppgift att hänga ut kontrollmarkeringar minst tre månader före
