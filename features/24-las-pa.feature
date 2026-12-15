# language: sv
Egenskap: Läs på
  Funktionären ska nå regler, anvisningar och guider för sin roll utan att leta.
  Listan byggs av källorna till de uppgifter som visas, så den följer rollen och tävlingstypen.

  Scenario: Läs på samlar källorna en gång var
    Givet två uppgifter med samma källa och en uppgift med en annan källa
    Så innehåller läslistan två källor

  Scenario: Läs på visar källor utan adress utan länk
    Givet en uppgift vars källa saknar adress
    Så finns källan i läslistan utan adress

  Scenario: Läs på visar källans version
    Givet en uppgift vars källa har en version från källregistret
    Så visar läslistan versionen
