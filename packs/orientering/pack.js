// GENERERAD från packs/orientering/pack.yaml av `npm run packs`. Ändra i YAML-filen, inte här.
export default {
  "id": "orientering",
  "name": "Orientering",
  "description": "Utkast för orienteringstävlingar. Uppgifterna är förslag att verifiera mot SOFT:s anvisningar.",
  "words": {
    "eventDay": "tävlingsdagen",
    "participants": "startande",
    "event": "tävling"
  },
  "orgTypes": [
    {
      "id": "klubb",
      "name": "Klubb"
    },
    {
      "id": "distrikt",
      "name": "Distrikt"
    }
  ],
  "orgs": [],
  "params": [
    {
      "id": "starters",
      "label": "Antal startande (uppskattning)",
      "type": "number",
      "default": 200
    },
    {
      "id": "level",
      "label": "Tävlingsklass",
      "type": "select",
      "options": [
        {
          "id": "nar",
          "name": "Närtävling"
        },
        {
          "id": "distrikt",
          "name": "Distriktstävling"
        },
        {
          "id": "nationell",
          "name": "Nationell tävling"
        }
      ],
      "default": "distrikt"
    },
    {
      "id": "arena",
      "label": "Arenatyp",
      "type": "select",
      "options": [
        {
          "id": "skog",
          "name": "Skog/terräng"
        },
        {
          "id": "stad",
          "name": "Stad/park"
        }
      ],
      "default": "skog"
    },
    {
      "id": "kartprogram",
      "label": "Kartprogram",
      "type": "select",
      "options": [
        {
          "id": "ocad",
          "name": "OCAD"
        },
        {
          "id": "oomapper",
          "name": "OpenOrienteering Mapper"
        },
        {
          "id": "annat",
          "name": "Annat eller inte bestämt"
        }
      ],
      "default": "annat"
    },
    {
      "id": "banprogram",
      "label": "Banläggningsprogram",
      "type": "select",
      "options": [
        {
          "id": "condes",
          "name": "Condes"
        },
        {
          "id": "purplepen",
          "name": "Purple Pen"
        },
        {
          "id": "ocad",
          "name": "OCAD"
        },
        {
          "id": "annat",
          "name": "Annat eller inte bestämt"
        }
      ],
      "default": "annat"
    },
    {
      "id": "tavlingsadmin",
      "label": "Tävlingsadministration",
      "type": "select",
      "options": [
        {
          "id": "meos",
          "name": "MeOS"
        },
        {
          "id": "ola",
          "name": "OLA"
        },
        {
          "id": "annat",
          "name": "Annat eller inte bestämt"
        }
      ],
      "default": "annat"
    }
  ],
  "kinds": [
    {
      "id": "sprint",
      "name": "Sprint",
      "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
      "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
      "srcRef": "soft/anvisningar-ol",
      "srcVersion": "2025"
    },
    {
      "id": "medel",
      "name": "Medeldistans",
      "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
      "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
      "srcRef": "soft/anvisningar-ol",
      "srcVersion": "2025"
    },
    {
      "id": "lang",
      "name": "Långdistans",
      "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
      "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
      "srcRef": "soft/anvisningar-ol",
      "srcVersion": "2025"
    },
    {
      "id": "stafett",
      "name": "Stafett",
      "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
      "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
      "srcRef": "soft/anvisningar-ol",
      "srcVersion": "2025"
    },
    {
      "id": "natt",
      "name": "Nattorientering",
      "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
      "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
      "srcRef": "soft/anvisningar-ol",
      "srcVersion": "2025"
    }
  ],
  "roles": [
    {
      "id": "tl",
      "name": "Tävlingsledare",
      "desc": "Leder och ansvarar för hela tävlingen."
    },
    {
      "id": "btl",
      "name": "Biträdande tävlingsledare",
      "desc": "Avlastar och ersätter tävlingsledaren.",
      "when": {
        "param": "starters",
        "gte": 300
      }
    },
    {
      "id": "bl",
      "name": "Banläggare",
      "desc": "Lägger banorna och ansvarar för kontrollerna i terrängen."
    },
    {
      "id": "bk",
      "name": "Bankontrollant",
      "desc": "Förbundets/distriktets kontrollant av banorna.",
      "when": {
        "param": "level",
        "not": "nar"
      }
    },
    {
      "id": "tk",
      "name": "Tävlingskontrollant",
      "desc": "Kontrollerar att tävlingen genomförs enligt reglerna.",
      "when": {
        "param": "level",
        "is": "nationell"
      }
    },
    {
      "id": "sek",
      "name": "Sekretariat och anmälan",
      "desc": "Anmälningar, efteranmälningar, hyrbrickor och frågor."
    },
    {
      "id": "start",
      "name": "Start",
      "desc": "Startlistor, upprop och startfållan."
    },
    {
      "id": "mal",
      "name": "Mål och tidtagning",
      "desc": "Elektronisk stämpling, utläsning och kontroll att alla är i mål."
    },
    {
      "id": "res",
      "name": "Resultat och speaker",
      "desc": "Resultatlistor, Eventor och speakning på arenan.",
      "when": {
        "param": "starters",
        "gte": 100
      }
    },
    {
      "id": "arena",
      "name": "Arena och bygg",
      "desc": "Bygger arenan, skyltning, el och toaletter."
    },
    {
      "id": "park",
      "name": "Parkering",
      "desc": "Parkeringsplats och trafik.",
      "when": {
        "any": [
          {
            "param": "arena",
            "is": "skog"
          },
          {
            "param": "starters",
            "gte": 300
          }
        ]
      }
    },
    {
      "id": "serv",
      "name": "Servering",
      "desc": "Försäljning av mat och fika."
    },
    {
      "id": "sjuk",
      "name": "Sjukvård",
      "desc": "Första hjälpen på arenan och vid behov i terrängen."
    },
    {
      "id": "mark",
      "name": "Markägar- och myndighetskontakt",
      "desc": "Markägare, jakträttshavare, kommun och länsstyrelse."
    },
    {
      "id": "miljo",
      "name": "Miljö och vilt",
      "desc": "Hänsyn till natur, vilt och känsliga områden.",
      "when": {
        "param": "arena",
        "is": "skog"
      }
    },
    {
      "id": "vx",
      "name": "Växlingsansvarig",
      "desc": "Växlingsfållan och kontroll av lagens växlingar.",
      "kind": "stafett"
    },
    {
      "id": "kart",
      "name": "Kartansvarig",
      "desc": "Kartframställning, kartutsnitt och leverans till banläggaren."
    },
    {
      "id": "ta",
      "name": "Tävlingsadministration",
      "desc": "Eventor, tävlingsprogrammet (MeOS/OLA), lottning, SI-enheter, datorer och nätverk."
    },
    {
      "id": "kom",
      "name": "Marknad, kommunikation och media",
      "desc": "Marknadsföring, partners, kommun, allmänhet och media.",
      "when": {
        "param": "level",
        "not": "nar"
      }
    }
  ],
  "tasks": {
    "tl": [
      {
        "ph": "f",
        "days": -365,
        "text": "Ansök om tävlingen hos distriktet och lägg upp den i Eventor",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -180,
        "text": "Utse funktionärer till alla roller och fördela ansvaret",
        "src": "https://www.orientering.se/media/wkcbax52/tl-pass4-planering-av-tavlingen.pdf",
        "srcName": "SOFT: TL-utbildning, planering av tävlingen",
        "srcRef": "soft/tl-planering",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -120,
        "text": "Gör budget och sätt avgifter",
        "src": "https://www.orientering.se/media/wkcbax52/tl-pass4-planering-av-tavlingen.pdf",
        "srcName": "SOFT: TL-utbildning, planering av tävlingen",
        "srcRef": "soft/tl-planering",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -90,
        "text": "Publicera inbjudan i Eventor",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -30,
        "text": "Håll funktionärsmöte och gå igenom checklistorna",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -7,
        "text": "Publicera PM till de tävlande",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Leda tävlingen och fatta beslut vid störningar",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Hantera protester enligt tävlingsreglerna",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 7,
        "text": "Skriv tävlingsledarrapport",
        "src": "https://www.orientering.se/media/kvykqgdi/tävlingsledarrapport.docx",
        "srcName": "SOFT: Tävlingsledarrapport (mall)",
        "srcRef": "soft/tavlingsledarrapport",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 14,
        "text": "Samla in AAR och skicka tack till funktionärerna",
        "src": "https://www.orientering.se/media/wkcbax52/tl-pass4-planering-av-tavlingen.pdf",
        "srcName": "SOFT: TL-utbildning, planering av tävlingen",
        "srcRef": "soft/tl-planering",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 30,
        "text": "Gör ekonomisk slutredovisning",
        "src": "https://www.orientering.se/media/wkcbax52/tl-pass4-planering-av-tavlingen.pdf",
        "srcName": "SOFT: TL-utbildning, planering av tävlingen",
        "srcRef": "soft/tl-planering",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -330,
        "text": "Gå igenom regelverket och distriktets anvisningar, sätt mål, ambitionsnivå och grov budget",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -330,
        "text": "Gör en grov tidsplan med datum för alla punkter i checklistorna",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -300,
        "text": "Utse huvudfunktionärer: banläggare, kartansvarig, markansvarig, arena, kommunikation, IT, kassör och logistik",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -300,
        "text": "Sök kommunalt bidrag för karta och genomförande (kommunen planerar långt i förväg)",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -240,
        "text": "Kontrollera mobiltäckningen vid arenan så att 1177 och 112 kan nås",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -120,
        "text": "Gör en riskanalys med säkerhetsrutiner för arena, tävlingsområde och trafik",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -90,
        "text": "Fastställ klasser, avgifter och stoppdatum och meddela tävlingsadministrationen",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -90,
        "text": "Ta fram terrängbeskrivningen tillsammans med banläggare och bankontrollant",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -60,
        "text": "Ta fram handlingsplan för dåligt väder",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -30,
        "text": "Utse ansvarig för att ladda upp karta och banor i Livelox",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -14,
        "text": "Planera prisutdelning och skaffa priser",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -14,
        "text": "Stäm av med alla funktionsansvariga: organisation, utbildning, tidplaner och risker",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Samråd med tävlingskontrollanten innan tävlingen avbryts eller ställs in",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Publicera beslut om regelärenden och protester i Eventor och via speakern",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 10,
        "text": "Signera tävlingsrapporten i Eventor senast 10 dagar efter tävlingen",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -330,
        "text": "Läs regelverket för OL och vad som ändrats i senaste utgåvan",
        "src": "https://orienteringse.sharepoint.com/:f:/s/SOFT-Externt/IgDVcVtpGHawQKq7jrEaIpgrAUGsLUqcVtQ7Vo7iO1thy6E",
        "srcName": "SOFT: Tävlingsregler och anvisningar för orienteringslöpning",
        "srcRef": "soft/regelverket-ol",
        "srcVersion": "gällande i mappen",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -100,
        "text": "Skriv terrängbeskrivningen för inbjudan och PM enligt SOFT:s anvisning",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Allm%C3%A4nt%20t%C3%A4vling/Terr%C3%A4ngbeskrivning%20f%C3%B6r%20inbjudan%20och%20PM%20-%2020190218.pdf",
        "srcName": "SOFT: Terrängbeskrivning för inbjudan och PM (2019-02-18)",
        "srcRef": "soft/terrangbeskrivning",
        "srcVersion": "2019-02-18",
        "assumption": true
      }
    ],
    "btl": [
      {
        "ph": "f",
        "days": -60,
        "text": "Gå igenom tävlingsledarens checklista och ta över delar",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Vara kontaktperson på arenan när tävlingsledaren är upptagen",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      }
    ],
    "bl": [
      {
        "ph": "f",
        "days": -180,
        "text": "Rekognosera terrängen och välj tävlingsområde",
        "src": "https://www.orientering.se/media/ar3azwqh/banläggar-pm.pdf",
        "srcName": "SOFT: Banläggar-PM",
        "srcRef": "soft/banlaggar-pm",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -90,
        "text": "Lägg banskisser och stäm av med bankontrollanten",
        "src": "https://www.orientering.se/media/ar3azwqh/banläggar-pm.pdf",
        "srcName": "SOFT: Banläggar-PM",
        "srcRef": "soft/banlaggar-pm",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -30,
        "text": "Beställ kartor",
        "src": "https://www.orientering.se/media/ar3azwqh/banläggar-pm.pdf",
        "srcName": "SOFT: Banläggar-PM",
        "srcRef": "soft/banlaggar-pm",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -14,
        "text": "Kontrollera banor i terrängen",
        "src": "https://www.orientering.se/media/ar3azwqh/banläggar-pm.pdf",
        "srcName": "SOFT: Banläggar-PM",
        "srcRef": "soft/banlaggar-pm",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -1,
        "text": "Placera ut kontroller",
        "src": "https://www.orientering.se/media/ar3azwqh/banläggar-pm.pdf",
        "srcName": "SOFT: Banläggar-PM",
        "srcRef": "soft/banlaggar-pm",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Vara tillgänglig vid frågor om kontroller",
        "src": "https://www.orientering.se/media/ar3azwqh/banläggar-pm.pdf",
        "srcName": "SOFT: Banläggar-PM",
        "srcRef": "soft/banlaggar-pm",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 1,
        "text": "Ta in alla kontroller och sätt tillbaka märkning",
        "src": "https://www.orientering.se/media/ar3azwqh/banläggar-pm.pdf",
        "srcName": "SOFT: Banläggar-PM",
        "srcRef": "soft/banlaggar-pm",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -1,
        "text": "Tänd och kontrollera reflexer på nattkontroller",
        "src": "https://www.orientering.se/media/ar3azwqh/banläggar-pm.pdf",
        "srcName": "SOFT: Banläggar-PM",
        "srcRef": "soft/banlaggar-pm",
        "srcVersion": "odaterad",
        "assumption": true,
        "kind": "natt"
      },
      {
        "ph": "f",
        "days": -10,
        "text": "Exportera banorna som IOF XML och lämna dem till tävlingsadministrationen",
        "src": "https://www.orientering.se/media/ar3azwqh/banläggar-pm.pdf",
        "srcName": "SOFT: Banläggar-PM",
        "srcRef": "soft/banlaggar-pm",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -300,
        "text": "Fastställ kartutsnitt och kartskalor och boka utskrifts- eller tryckmetod",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/2%20-%20Checklista%20f%C3%B6r%20banl%C3%A4ggare%20%26%20bankontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för banläggare/bankontrollant (2024-02-28)",
        "srcRef": "soft/checklista-bl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -180,
        "text": "Ta fram banstråk och typbanor, med frizoner för vilt och utan mötande banstråk",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20Banl%C3%A4ggning.docx",
        "srcName": "SOFT: Guide för banläggning (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-banlaggning",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -120,
        "text": "Gör klart samtliga banor i banläggningsprogrammet och lämna banfilen till bankontrollanten",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20Banl%C3%A4ggning.docx",
        "srcName": "SOFT: Guide för banläggning (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-banlaggning",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -90,
        "text": "Häng ut kontrollmarkeringar och justera banor och kontrollbeskrivningar (vid vårtävling redan på hösten, före snön)",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20Banl%C3%A4ggning.docx",
        "srcName": "SOFT: Guide för banläggning (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-banlaggning",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -60,
        "text": "Lämna startplatser, klass per bana och snitselväg till start",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20Banl%C3%A4ggning.docx",
        "srcName": "SOFT: Guide för banläggning (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-banlaggning",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -45,
        "text": "Lämna antal SI-enheter, kodsiffror och radiokontroller till tävlingsadministrationen",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20Banl%C3%A4ggning.docx",
        "srcName": "SOFT: Guide för banläggning (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-banlaggning",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -30,
        "text": "Markera förbudsområden i terrängen och på kartan",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/2%20-%20Checklista%20f%C3%B6r%20banl%C3%A4ggare%20%26%20bankontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för banläggare/bankontrollant (2024-02-28)",
        "srcRef": "soft/checklista-bl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -7,
        "text": "Provlöp banorna under så tävlingslika förhållanden som möjligt",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/2%20-%20Checklista%20f%C3%B6r%20banl%C3%A4ggare%20%26%20bankontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för banläggare/bankontrollant (2024-02-28)",
        "srcRef": "soft/checklista-bl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -150,
        "text": "Stäm av klasser, svårighetsnivåer, banlängder och beräknade segrartider",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Klasser%2C%20sv%C3%A5righetsniv%C3%A5er%2C%20banl%C3%A4ngder%20%26%20ber%C3%A4knade%20segrartider/Klasser%2C%20sv%C3%A5righetsniv%C3%A5er%2C%20banl%C3%A4ngder%20%26%20ber%C3%A4knade%20segrartider%20-%2020260701.pdf",
        "srcName": "SOFT: Klasser, svårighetsnivåer, banlängder och beräknade segrartider (2026-07-01)",
        "srcRef": "soft/klasser-banlangder",
        "srcVersion": "2026-07-01",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -60,
        "text": "Gör kontrollbeskrivningarna enligt SOFT:s anvisning",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Banl%C3%A4ggning/Kontrollbeskrivningar%202024%20-%2020240112.pdf",
        "srcName": "SOFT: Kontrollbeskrivningar (2024-01-12)",
        "srcRef": "soft/kontrollbeskrivningar",
        "srcVersion": "2024-01-12",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -180,
        "text": "Läs de särskilda sprintreglerna och karttecknen",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Karta/Kartnormer%20%26%20relaterat/%C3%96vriga%20normrelaterade%20dokument%20%26%20guider/S%C3%A4rskilda%20sprintregler%20och%20karttecken%20-%2020230629.pdf",
        "srcName": "SOFT: Särskilda sprintregler och karttecken (2023-06-29)",
        "srcRef": "soft/sprintregler",
        "srcVersion": "2023-06-29",
        "assumption": true,
        "kind": "sprint"
      }
    ],
    "bk": [
      {
        "ph": "f",
        "days": -90,
        "text": "Granska banskisserna",
        "src": "https://www.orientering.se/media/x0basjjq/bankontrollant-pm.pdf",
        "srcName": "SOFT: Bankontrollant-PM",
        "srcRef": "soft/bankontrollant-pm",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -14,
        "text": "Kontrollera kontrollpunkterna i terrängen",
        "src": "https://www.orientering.se/media/x0basjjq/bankontrollant-pm.pdf",
        "srcName": "SOFT: Bankontrollant-PM",
        "srcRef": "soft/bankontrollant-pm",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -1,
        "text": "Kontrollera utplacerade kontroller",
        "src": "https://www.orientering.se/media/x0basjjq/bankontrollant-pm.pdf",
        "srcName": "SOFT: Bankontrollant-PM",
        "srcRef": "soft/bankontrollant-pm",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 7,
        "text": "Lämna bankontrollantens rapport",
        "src": "https://www.orientering.se/media/x0basjjq/bankontrollant-pm.pdf",
        "srcName": "SOFT: Bankontrollant-PM",
        "srcRef": "soft/bankontrollant-pm",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -120,
        "text": "Kontrollera och godkänn terrängbeskrivningen innan inbjudan publiceras",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/2%20-%20Checklista%20f%C3%B6r%20banl%C3%A4ggare%20%26%20bankontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för banläggare/bankontrollant (2024-02-28)",
        "srcRef": "soft/checklista-bl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Kontrollera att alla kontrollmarkeringar står rätt före första start",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/2%20-%20Checklista%20f%C3%B6r%20banl%C3%A4ggare%20%26%20bankontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för banläggare/bankontrollant (2024-02-28)",
        "srcRef": "soft/checklista-bl",
        "srcVersion": "2024-02-28",
        "assumption": true
      }
    ],
    "tk": [
      {
        "ph": "f",
        "days": -30,
        "text": "Gå igenom tävlingens förberedelser med tävlingsledaren",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Kontrollera genomförandet på tävlingsdagen",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 7,
        "text": "Skriv tävlingskontrollantens rapport",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -90,
        "text": "Granska och godkänn inbjudan innan den publiceras",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -7,
        "text": "Granska och godkänn tävlings-PM och startlistor innan de publiceras",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/4%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsadministrat%C3%B6r%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsadministratör (2024-02-28)",
        "srcRef": "soft/checklista-ta",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 10,
        "text": "Granska och signera tävlingsrapporten i Eventor",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/1%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsledare%20%26%20t%C3%A4vlingskontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsledare/tävlingskontrollant (2024-02-28)",
        "srcRef": "soft/checklista-tl",
        "srcVersion": "2024-02-28",
        "assumption": true
      }
    ],
    "sek": [
      {
        "ph": "f",
        "days": -60,
        "text": "Öppna anmälan i Eventor",
        "src": "https://eventor.orientering.se/Documents/Guide_Eventor_-_Get_data_via_API.pdf",
        "srcName": "SOFT: Eventor, hämta data via API",
        "srcRef": "soft/eventor-api",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -5,
        "text": "Stäng ordinarie anmälan och exportera anmälningslista",
        "src": "https://eventor.orientering.se/Documents/Guide_Eventor_-_Get_data_via_API.pdf",
        "srcName": "SOFT: Eventor, hämta data via API",
        "srcRef": "soft/eventor-api",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Ta emot efteranmälningar och lämna ut hyrbrickor",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 3,
        "text": "Fakturera klubbar och följ upp saknade hyrbrickor",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      }
    ],
    "start": [
      {
        "ph": "f",
        "days": -3,
        "text": "Skriv ut startlistor",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Bygg startfållan och synka startklockan",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Rapportera ej startande till mål och sekretariat",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -90,
        "text": "Besök startplatserna och gå snitselvägen till start",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20Start.docx",
        "srcName": "SOFT: Guide för start (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-start",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -45,
        "text": "Beställ enheter för töm, check och start",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20Start.docx",
        "srcName": "SOFT: Guide för start (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-start",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -21,
        "text": "Beställ plastfickor till kartorna",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20Start.docx",
        "srcName": "SOFT: Guide för start (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-start",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -4,
        "text": "Plocka kartor och skriv ut uppföljningskartor",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20Start.docx",
        "srcName": "SOFT: Guide för start (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-start",
        "srcVersion": "odaterad",
        "assumption": true
      }
    ],
    "mal": [
      {
        "ph": "f",
        "days": -7,
        "text": "Testa stämplingsutrustning och utläsning",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Läs ut brickor och kontrollera felstämplingar",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Kontrollera att alla startade löpare är i mål (alla ute ur skogen)",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -7,
        "text": "Lägg upp tävlingen i MeOS: importera anmälningar från Eventor och banor från banläggningsprogrammet",
        "src": "https://www.melin.nu/meos/",
        "srcName": "MeOS",
        "assumption": true,
        "if": {
          "param": "tavlingsadmin",
          "is": "meos"
        },
        "retired": true
      },
      {
        "ph": "f",
        "days": -7,
        "text": "Lägg upp tävlingen i OLA: importera anmälningar från Eventor och banor från banläggningsprogrammet",
        "src": "https://eventor.orientering.se/Documents/Guide_Eventor_-_Lagga_till_och_administrera_en_tavling.pdf",
        "srcName": "Eventor: lägga till och administrera en tävling",
        "assumption": true,
        "if": {
          "param": "tavlingsadmin",
          "is": "ola"
        },
        "retired": true
      }
    ],
    "res": [
      {
        "ph": "u",
        "days": 0,
        "text": "Publicera preliminära resultat på arenan",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 1,
        "text": "Ladda upp resultat till Eventor",
        "src": "https://eventor.orientering.se/Documents/Guide_Eventor_-_Get_data_via_API.pdf",
        "srcName": "SOFT: Eventor, hämta data via API",
        "srcRef": "soft/eventor-api",
        "srcVersion": "odaterad",
        "assumption": true
      }
    ],
    "arena": [
      {
        "ph": "f",
        "days": -30,
        "text": "Planera arenan: start, mål, toaletter, el och skyltning",
        "src": "https://www.orientering.se/media/wkcbax52/tl-pass4-planering-av-tavlingen.pdf",
        "srcName": "SOFT: TL-utbildning, planering av tävlingen",
        "srcRef": "soft/tl-planering",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -1,
        "text": "Bygg arenan och sätt upp vägvisning",
        "src": "https://www.orientering.se/media/wkcbax52/tl-pass4-planering-av-tavlingen.pdf",
        "srcName": "SOFT: TL-utbildning, planering av tävlingen",
        "srcRef": "soft/tl-planering",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 0,
        "text": "Riva arenan och städa",
        "src": "https://www.orientering.se/media/wkcbax52/tl-pass4-planering-av-tavlingen.pdf",
        "srcName": "SOFT: TL-utbildning, planering av tävlingen",
        "srcRef": "soft/tl-planering",
        "srcVersion": "odaterad",
        "assumption": true
      }
    ],
    "park": [
      {
        "ph": "f",
        "days": -60,
        "text": "Ordna parkeringsplats och eventuellt tillstånd",
        "src": "https://www.orientering.se/media/wkcbax52/tl-pass4-planering-av-tavlingen.pdf",
        "srcName": "SOFT: TL-utbildning, planering av tävlingen",
        "srcRef": "soft/tl-planering",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Dirigera parkering",
        "src": "https://www.orientering.se/media/wkcbax52/tl-pass4-planering-av-tavlingen.pdf",
        "srcName": "SOFT: TL-utbildning, planering av tävlingen",
        "srcRef": "soft/tl-planering",
        "srcVersion": "odaterad",
        "assumption": true
      }
    ],
    "serv": [
      {
        "ph": "f",
        "days": -14,
        "text": "Planera meny och handla",
        "src": "https://www.orientering.se/media/wkcbax52/tl-pass4-planering-av-tavlingen.pdf",
        "srcName": "SOFT: TL-utbildning, planering av tävlingen",
        "srcRef": "soft/tl-planering",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 1,
        "text": "Redovisa kassan",
        "src": "https://www.orientering.se/media/wkcbax52/tl-pass4-planering-av-tavlingen.pdf",
        "srcName": "SOFT: TL-utbildning, planering av tävlingen",
        "srcRef": "soft/tl-planering",
        "srcVersion": "odaterad",
        "assumption": true
      }
    ],
    "sjuk": [
      {
        "ph": "f",
        "days": -30,
        "text": "Bemanna sjukvården och ta fram larmplan",
        "src": "https://www.orientering.se/media/wkcbax52/tl-pass4-planering-av-tavlingen.pdf",
        "srcName": "SOFT: TL-utbildning, planering av tävlingen",
        "srcRef": "soft/tl-planering",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Ha första hjälpen-utrustning på arenan",
        "src": "https://www.orientering.se/media/wkcbax52/tl-pass4-planering-av-tavlingen.pdf",
        "srcName": "SOFT: TL-utbildning, planering av tävlingen",
        "srcRef": "soft/tl-planering",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 3,
        "text": "Rapportera olyckor och tillbud",
        "src": "https://www.orientering.se/media/wkcbax52/tl-pass4-planering-av-tavlingen.pdf",
        "srcName": "SOFT: TL-utbildning, planering av tävlingen",
        "srcRef": "soft/tl-planering",
        "srcVersion": "odaterad",
        "assumption": true
      }
    ],
    "mark": [
      {
        "ph": "f",
        "days": -270,
        "text": "Inhämta markägarnas tillstånd",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -180,
        "text": "Kontakta jakträttshavare om tidpunkten",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -90,
        "text": "Samråd med kommun/länsstyrelse vid behov",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true,
        "if": {
          "param": "starters",
          "gte": 500
        }
      },
      {
        "ph": "e",
        "days": 14,
        "text": "Skicka rapport och tack till markägarna",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      }
    ],
    "miljo": [
      {
        "ph": "f",
        "days": -180,
        "text": "Kontrollera skyddade områden och viltvård",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 3,
        "text": "Följ upp eventuella markskador",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      }
    ],
    "vx": [
      {
        "ph": "f",
        "days": -14,
        "text": "Planera växlingsfållan",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Bemanna växlingen och kontrollera lagens växlingar",
        "src": "https://orientering.se/media/111bixvq/anvisningar-ol-tävlingar-2025-250401.pdf",
        "srcName": "SOFT: Anvisningar OL-tävlingar (2025)",
        "srcRef": "soft/anvisningar-ol",
        "srcVersion": "2025",
        "assumption": true
      }
    ],
    "kart": [
      {
        "ph": "f",
        "days": -365,
        "text": "Ta fram första version av kartan över tävlingsområdet",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20Banl%C3%A4ggning.docx",
        "srcName": "SOFT: Guide för banläggning (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-banlaggning",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -300,
        "text": "Hämta kommunens primärkarta som underlag för sprintkartan",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/2%20-%20Checklista%20f%C3%B6r%20banl%C3%A4ggare%20%26%20bankontrollant%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för banläggare/bankontrollant (2024-02-28)",
        "srcRef": "soft/checklista-bl",
        "srcVersion": "2024-02-28",
        "assumption": true,
        "kind": "sprint"
      },
      {
        "ph": "f",
        "days": -180,
        "text": "Leverera färdig karta till banläggaren",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20Banl%C3%A4ggning.docx",
        "srcName": "SOFT: Guide för banläggning (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-banlaggning",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -365,
        "text": "Rita kartan enligt kartnormen ISOM",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Karta/Kartnormer%20%26%20relaterat/Kartnormen%20-%20ISOM%202017-2%20(v6)%20-%2020240301.pdf",
        "srcName": "SOFT: Kartnormen ISOM 2017-2 (2024-03-01)",
        "srcRef": "soft/kartnormen-isom",
        "srcVersion": "2024-03-01",
        "assumption": true,
        "if": {
          "param": "arena",
          "is": "skog"
        }
      },
      {
        "ph": "f",
        "days": -365,
        "text": "Rita kartan enligt sprintnormen ISSprOM",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Karta/Kartnormer%20%26%20relaterat/Sprintnormen%20-%20ISSprOM%202019-2%20(v6)%20-%2020240301.pdf",
        "srcName": "SOFT: Sprintnormen ISSprOM 2019-2 (2024-03-01)",
        "srcRef": "soft/sprintnormen-issprom",
        "srcVersion": "2024-03-01",
        "assumption": true,
        "kind": "sprint"
      },
      {
        "ph": "f",
        "days": -120,
        "text": "Gör kartkontroll med SOFT:s protokoll",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Karta/Kartkontroll/Protokoll%20och%20guide%20f%C3%B6r%20kartkontroll%20av%20skogskartor%20-%2020210202.docx",
        "srcName": "SOFT: Protokoll och guide för kartkontroll av skogskartor (2021-02-02)",
        "srcRef": "soft/kartkontroll-skog",
        "srcVersion": "2021-02-02",
        "assumption": true,
        "if": {
          "param": "arena",
          "is": "skog"
        }
      }
    ],
    "ta": [
      {
        "ph": "f",
        "days": -150,
        "text": "Registrera tävlingens uppgifter i Eventor: klasser, avgifter, arena och funktionärer",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20T%C3%A4vlingsadministration.docx",
        "srcName": "SOFT: Manual för tävlingsadministration (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-ta",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -45,
        "text": "Sammanställ behovet av SI-enheter och boka dem",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20programmering%20av%20SI%20enheter.docx",
        "srcName": "SOFT: Guide för programmering av SI-enheter (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-si",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -30,
        "text": "Planera startdjup, lottning, efteranmälda och klasser per bana med banläggaren",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/4%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsadministrat%C3%B6r%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsadministratör (2024-02-28)",
        "srcRef": "soft/checklista-ta",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -30,
        "text": "Slå på livebevakning och liveresultat i Eventor",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/4%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsadministrat%C3%B6r%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsadministratör (2024-02-28)",
        "srcRef": "soft/checklista-ta",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -14,
        "text": "Lägg upp tävlingen i MeOS: importera anmälningar från Eventor och banor från banläggningsprogrammet",
        "src": "https://www.melin.nu/meos/",
        "srcName": "MeOS",
        "assumption": true,
        "if": {
          "param": "tavlingsadmin",
          "is": "meos"
        }
      },
      {
        "ph": "f",
        "days": -14,
        "text": "Lägg upp tävlingen i OLA: importera anmälningar från Eventor och banor från banläggningsprogrammet",
        "src": "https://eventor.orientering.se/Documents/Guide_Eventor_-_Lagga_till_och_administrera_en_tavling.pdf",
        "srcName": "Eventor: lägga till och administrera en tävling",
        "assumption": true,
        "if": {
          "param": "tavlingsadmin",
          "is": "ola"
        }
      },
      {
        "ph": "f",
        "days": -14,
        "text": "Testkör tävlingen i tävlingsprogrammet med testbrickor",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20T%C3%A4vlingsadministration.docx",
        "srcName": "SOFT: Manual för tävlingsadministration (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-ta",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -14,
        "text": "Säkerställ backup av tävlingsdatabasen och en plan om systemet havererar",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/4%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsadministrat%C3%B6r%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsadministratör (2024-02-28)",
        "srcRef": "soft/checklista-ta",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -3,
        "text": "Ladda in anmälda, lotta med seedning och ta fram startlistor",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20T%C3%A4vlingsadministration.docx",
        "srcName": "SOFT: Manual för tävlingsadministration (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-ta",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -3,
        "text": "Programmera SI-enheterna och synkronisera tiden",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20programmering%20av%20SI%20enheter.docx",
        "srcName": "SOFT: Guide för programmering av SI-enheter (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-si",
        "srcVersion": "odaterad",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -1,
        "text": "Bygg datorer och nätverk på tävlingsplatsen med batteribackup",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/4%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsadministrat%C3%B6r%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsadministratör (2024-02-28)",
        "srcRef": "soft/checklista-ta",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "u",
        "days": 0,
        "text": "Verifiera stämplingsenheterna: programversion, batteri, tid och funktion",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/4%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsadministrat%C3%B6r%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsadministratör (2024-02-28)",
        "srcRef": "soft/checklista-ta",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 0,
        "text": "Ta fram tävlingsrapporten i Eventor direkt efter tävlingen",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/4%20-%20Checklista%20f%C3%B6r%20t%C3%A4vlingsadministrat%C3%B6r%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för tävlingsadministratör (2024-02-28)",
        "srcRef": "soft/checklista-ta",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 7,
        "text": "Återställ SI-enheterna och lämna tillbaka lånade enheter",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/%C3%96vrigt%20-%20Delade%20dokument%20fr%C3%A5n%20arrang%C3%B6rer%20(ej%20fr%C3%A5n%20SOFT)/Arrang%C3%B6rsguider%20Sn%C3%A4ttringe%20SK/Guide%20f%C3%B6r%20programmering%20av%20SI%20enheter.docx",
        "srcName": "SOFT: Guide för programmering av SI-enheter (delad av Snättringe SK)",
        "srcRef": "soft/snattringe-si",
        "srcVersion": "odaterad",
        "assumption": true
      }
    ],
    "kom": [
      {
        "ph": "f",
        "days": -180,
        "text": "Ta tidig kontakt med kommun, destination och lokala partners",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/3%20-%20Checklista%20f%C3%B6r%20marknads-%2C%20kommunikations-%20%26%20medieansvarig%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för marknads-, kommunikations- och medieansvarig (2024-02-28)",
        "srcRef": "soft/checklista-kom",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -90,
        "text": "Gör tävlingssidan och inbjudan lockande med kartprov och bilder",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/3%20-%20Checklista%20f%C3%B6r%20marknads-%2C%20kommunikations-%20%26%20medieansvarig%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för marknads-, kommunikations- och medieansvarig (2024-02-28)",
        "srcRef": "soft/checklista-kom",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -60,
        "text": "Ta fram plan för kommunikation med deltagarna: kanaler och svarstider",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/3%20-%20Checklista%20f%C3%B6r%20marknads-%2C%20kommunikations-%20%26%20medieansvarig%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för marknads-, kommunikations- och medieansvarig (2024-02-28)",
        "srcRef": "soft/checklista-kom",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -30,
        "text": "Informera allmänheten i området om tävlingen, till exempel med skyltar",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/3%20-%20Checklista%20f%C3%B6r%20marknads-%2C%20kommunikations-%20%26%20medieansvarig%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för marknads-, kommunikations- och medieansvarig (2024-02-28)",
        "srcRef": "soft/checklista-kom",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "f",
        "days": -14,
        "text": "Bjud in lokala medier, partners och gäster",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/3%20-%20Checklista%20f%C3%B6r%20marknads-%2C%20kommunikations-%20%26%20medieansvarig%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för marknads-, kommunikations- och medieansvarig (2024-02-28)",
        "srcRef": "soft/checklista-kom",
        "srcVersion": "2024-02-28",
        "assumption": true
      },
      {
        "ph": "e",
        "days": 1,
        "text": "Skicka resultat och nyheter till lokala medier",
        "src": "https://orienteringse.sharepoint.com/sites/SOFT-Externt/Delade%20dokument/Hemsidan/St%C3%B6ddokument%20%26%20filer%20(till%20regelverket)/Gren%201%20-%20OL/Checklistor/3%20-%20Checklista%20f%C3%B6r%20marknads-%2C%20kommunikations-%20%26%20medieansvarig%20-%2020240228.pdf",
        "srcName": "SOFT: Checklista för marknads-, kommunikations- och medieansvarig (2024-02-28)",
        "srcRef": "soft/checklista-kom",
        "srcVersion": "2024-02-28",
        "assumption": true
      }
    ]
  },
  "logKinds": [
    {
      "id": "protest",
      "name": "Protest",
      "rep": "Tävlingsledarrapport"
    },
    {
      "id": "skada",
      "name": "Skadad löpare",
      "rep": "Olycks- och tillbudsrapport"
    },
    {
      "id": "saknad",
      "name": "Saknad löpare",
      "rep": "Olycks- och tillbudsrapport"
    },
    {
      "id": "kontroll",
      "name": "Felaktig eller saknad kontroll",
      "rep": "Tävlingsledarrapport"
    },
    {
      "id": "tid",
      "name": "Tidtagningsfel",
      "rep": "Tävlingsledarrapport"
    },
    {
      "id": "mark",
      "name": "Markskada eller klagomål från markägare",
      "rep": "Markägarrapport"
    }
  ],
  "quick": [
    "Saknas kontroll ",
    "Skadad löpare vid ",
    "Är alla löpare i mål?",
    "Kontroll på plats? Nr "
  ],
  "documents": [
    {
      "id": "tlrapport",
      "name": "Tävlingsledarrapport (utkast)",
      "to": [
        {
          "when": {
            "param": "level",
            "is": "nationell"
          },
          "text": "Förbundet och distriktet"
        },
        {
          "text": "Distriktet"
        }
      ],
      "template": "# Tävlingsledarrapport: {{ev.name}}\n\nArrangör: {{ev.org}}. Datum: {{ev.date}}. Plats: {{ev.place}}.\nAntal startande (uppskattning): {{ev.params.starters}}.\n\nUtkast byggt från appen. Använd SOFT:s mall för den rapport som skickas in.\n\n## Händelser\n\n{{#log.Tävlingsledarrapport}}\n- {{kindName}}: {{text}}\n{{/log.Tävlingsledarrapport}}\n{{^log.Tävlingsledarrapport}}\nInga noterade händelser.\n{{/log.Tävlingsledarrapport}}\n\n## Olyckor och tillbud\n\n{{#log.Olycks- och tillbudsrapport}}\n- {{kindName}}: {{text}}\n{{/log.Olycks- och tillbudsrapport}}\n{{^log.Olycks- och tillbudsrapport}}\nInga noterade olyckor eller tillbud.\n{{/log.Olycks- och tillbudsrapport}}\n\n## Lärdomar\n\n{{#aar.n}}Snittbetyg från funktionärerna: {{aar.avg}} av 5 ({{aar.n}} svar).{{/aar.n}}\n{{^aar.n}}Inga AAR-svar ännu.{{/aar.n}}\n"
    },
    {
      "id": "markagare",
      "name": "Rapport och tack till markägare",
      "to": "Markägare och jakträttshavare",
      "template": "# Tack för att vi fick vara på er mark\n\n{{ev.org}} genomförde {{ev.name}} den {{ev.date}} med cirka {{ev.params.starters}} startande.\n\n## Noteringar om marken\n\n{{#log.Markägarrapport}}\n- {{text}}\n{{/log.Markägarrapport}}\n{{^log.Markägarrapport}}\nInga markskador har noterats.\n{{/log.Markägarrapport}}\n"
    }
  ],
  "aarQuestions": null
};
