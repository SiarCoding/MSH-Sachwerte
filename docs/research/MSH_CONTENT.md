# MSH Sachwerte — Content-Mapping auf den Ashford-Klon

Quelle: „MSH Sachwerte – Website-Relaunch, Änderungsprotokoll und Umsetzungsbriefing“, v1.0, 21.10.2026.
Regeln aus dem Briefing, die beim Texten gelten:
- Keine pauschalen Steuer-/Renditeversprechen („Steuern halbieren“ o. ä. verboten). Steuerwirkung = individuell zu prüfender Baustein.
- Keine erfundenen Testimonials, Personen-Identitäten, Partnerlogos oder unbelegten Kennzahlen. „Erfolgreich“ und „Mandanten“ vermeiden.
- Kein Inhouse-Team suggerieren: ein Ansprechpartner (Jacek Wnuk) + koordiniertes Netzwerk externer Spezialisten.
- Ton: stilvoll, ruhig, hochwertig, wirtschaftlich fundiert (Boutique / Private Wealth). Sie-Form.
- Bilder und Videos bleiben vorerst unverändert (Kundenvorgabe). Layout, Animationen, Abstände bleiben 1:1.
- Texte mit [Platzhalter] sind sichtbar als solche markiert, bis Daten/Freigaben vorliegen.

Gemeinsame Bausteine: Wortmarke `@/components/MshLogo` ersetzt „Ashford&“ + LogoMark überall.
Primär-CTA überall: „Investment-Check starten“ → `/kontakt`. Sekundär: „Aktuelle Projekte ansehen“ → `/projekte`.

---

## Header (`Header.tsx`)
- Logo: `<MshLogo />` (Farbe via currentColor: weiß auf dunkel, Navy auf Creme), Link `/`.
- Navigation: Kapitalanlagen `/kapitalanlageimmobilien` · Projekte `/projekte` · Kundenstimmen `/kundenstimmen` · Wissen `/wissen` · Über MSH `/ueber-msh` · Kontakt `/kontakt`
- CTA-Pill: „Investment-Check starten“ → `/kontakt` (Pill wird breiter — Breite automatisch).
- Mobile-Menü: dieselben Links + CTA „Investment-Check starten“.

## Hero (`HeroSection.tsx`) — Video + Parallax bleiben
- **Filterleiste komplett entfernen** (Suche, Dropdowns, „See all properties“) — auf allen Breakpoints.
- Stattdessen CTA-Zeile (gap 16px): `<PillButton href="/kontakt" label="Investment-Check starten" variant="dark" />` und ein
  sekundärer Outline-Link „Aktuelle Projekte ansehen“ → `/projekte` (h 46px, radius 100px, 1px Rahmen rgba(255,255,255,.45), Text weiß Manrope 17px, padding 0 24px, hover opacity .85).
- Kicker über H1 (Eyebrow, gold): „Denkmal · Neubau & QNG · Bestand“
- H1: „Aus gutem Einkommen bleibende Werte machen.“ (Schriftgröße/Spacing wie bisher; Breite so erweitern, dass max. 3 Zeilen auf Desktop: ca. 900px)
- Subline: „Ausgewählte Kapitalanlageimmobilien in Denkmal, Neubau & QNG und Bestand – persönlich analysiert, strukturiert finanziert und langfristig begleitet.“

## About (`AboutSection.tsx`) → „Über MSH“
- Eyebrow: „/ Über MSH“
- H3: „Persönlich geführt. Im Netzwerk leistungsstark.“
- Text: „Bei MSH Sachwerte haben Sie mit Jacek Wnuk einen festen Ansprechpartner. Für die einzelnen Fachbereiche werden spezialisierte Partner gezielt eingebunden. So bleiben Entscheidungswege kurz, Zuständigkeiten klar und die Betreuung durchgängig.“
- Button: „Mehr über MSH“ → `/ueber-msh`
- Metrics (4 Karten):
  1. „300+“ — „Kapitalanleger begleitet“  (Kennzahl laut Briefing noch nachzuweisen)
  2. „3“ — „Anlageklassen“
  3. „1“ — „fester Ansprechpartner“
  4. „2“ — „Standorte: Ahrensfelde & Dresden“

## Listings (`ListingsSection.tsx`) → „Drei Säulen“
- Eyebrow: „/ Kapitalanlagen“
- H2: „Drei Wege zum Sachwert. Eine Strategie.“
- Text: „Denkmal, Neubau & QNG und Bestand – drei Anlageklassen mit eigenen Stärken. Welche zu Ihrer Ausgangssituation passt, prüfen wir gemeinsam.“
- Button: „Alle Kapitalanlagen“ → `/kapitalanlageimmobilien`
- Karten (Bilder bleiben listing-1/2/3). Ortszeile → Kategorie-Zeile, Titel, 2 Chips, rechts statt Preis ein Textlink „Mehr erfahren“:
  1. Zeile „Anlageklasse 01“ · Titel „Denkmal“ · Text (unter Titel, 2 Zeilen, opacity .7): „Historische Substanz, besondere Abschreibungsmöglichkeiten, Sanierungsqualität und langfristige Vermietbarkeit.“ · Chips „Sanierungsqualität“, „Denkmal-AfA*“ · Link `/denkmalimmobilien`
  2. „Anlageklasse 02“ · „Neubau & QNG“ · „Moderner Wohnraum, Energieeffizienz, aktuelle Abschreibungsmodelle und projektbezogene Förderung.“ · Chips „Energieeffizienz“, „QNG-Förderung*“ · `/neubau-qng`
  3. „Anlageklasse 03“ · „Bestand“ · „Bestehende Substanz, laufende Erträge, belastbare Kostenstruktur und nachvollziehbare Wirtschaftlichkeit.“ · Chips „Laufende Erträge“, „Cashflow“ · `/bestandsimmobilien`
- Fußnote unter dem Grid (Manrope 13px, opacity .55): „* Steuerliche und förderrechtliche Wirkung ist stets individuell und projektbezogen zu prüfen. MSH Sachwerte bietet keine Steuer- oder Rechtsberatung.“

## Services (`ServicesSection.tsx`) → „Vier Schritte der Zusammenarbeit“ (4 Zeilen statt 3)
- Eyebrow: „/ Zusammenarbeit“ · H3: „Vier Schritte. Ein Ansprechpartner.“
- Zeilen (großes Wort / Text / Bild):
  1. „Analyse“ — „Wir analysieren Ihre Ausgangssituation: Einkommen, Liquidität, bestehendes Vermögen und Ihre Ziele.“ — service-buy.jpg
  2. „Strategie“ — „Gemeinsam definieren wir Strategie und Finanzierungsrahmen – nachvollziehbar gerechnet und auf Ihre Situation abgestimmt.“ — service-rent.jpg
  3. „Auswahl“ — „Wir wählen die passende Immobilie aus Denkmal, Neubau & QNG oder Bestand und prüfen Standort, Objekt und Kaufpreis.“ — service-sell.jpg
  4. „Begleitung“ — „Kauf, Vermietung und Verwaltung koordinieren wir mit unserem Partnernetzwerk – Sie behalten einen Ansprechpartner.“ — service-buy.jpg (Bild wiederverwenden)
- Links: alle → `/kapitalanlageimmobilien`

## Vision (`VisionSection.tsx`) → Strategieabschnitt
- Label-Zeile: „Vermögensstrategie“
- Block 1: „Ein gutes Einkommen ist noch keine Vermögensstrategie.“
- Block 2: „Je früher die Strategie steht, desto länger kann Ihr Sachwert für Sie arbeiten.“
- Block 3: „Steuerwirkung, Liquidität und Sachwertaufbau – individuell geprüft, nie pauschal versprochen.“

## Perspective (`PerspectiveSection.tsx`) → Qualitätsprinzipien
- Label: „Unsere Prinzipien“
- H3: „Persönlich geführt. Wirtschaftlich geprüft. Transparent gerechnet.“
- Text: „Jede Immobilie wird auf Standort, Objekt, Kaufpreis, Finanzierung, Steuern, Vermietung und Exit geprüft – und im Netzwerk umgesetzt.“
  (bisherige `<br />`-Umbrüche entfernen bzw. sinnvoll neu setzen)

## Testimonial (`TestimonialSection.tsx`) → Kundenstimmen (Freigaben ausstehend)
- Label-Zeile: „Kundenstimmen“
- Keine erfundenen Zitate/Namen. Drei Platzhalter (Bilder bleiben):
  1. Zitat: „Erfahrungen, die mehr sagen als ein Verkaufsversprechen.“ · Name: „Kundenstimme folgt“ · Rolle: „[Platzhalter – Freigabe ausstehend]“
  2. Zitat: „Hier erscheint eine freigegebene Stimme eines Kapitalanlegers – mit Beruf und Ort, sofern freigegeben.“ · „Kundenstimme folgt“ · „[Platzhalter – Freigabe ausstehend]“
  3. Zitat: „Text-, Video- und Google-Bewertungen werden nach dokumentierter Freigabe veröffentlicht.“ · „Google-Bewertungen“ · „[Platzhalter – Profil im Aufbau]“

## Off-plan (`OffPlanSection.tsx`) → Projekte
- Eyebrow: „/ Projekte“ · H2: „Ausgewählte Investitionsmöglichkeiten in Wachstumsregionen.“
- Text: „Fokus auf Dresden und Sachsen, ergänzt um Leipzig/Mitteldeutschland, Berlin und weitere ausgewählte Standorte.“
- Button: „Aktuelle Projekte ansehen“ → `/projekte`
- Karten (Bilder bleiben):
  1. Ort „Dresden & Sachsen“ · Titel „[Projektname folgt]“ · Preiszeile „Kaufpreis auf Anfrage“ · Chips „Status: verfügbar“, „Produktart: Denkmal“
  2. „Leipzig / Mitteldeutschland“ · „[Projektname folgt]“ · „Kaufpreis auf Anfrage“ · „Status: vorgemerkt“, „Produktart: Neubau & QNG“
  3. „Berlin“ · „[Projektname folgt]“ · „Kaufpreis auf Anfrage“ · „Status: verfügbar“, „Produktart: Bestand“
  Links: `/projekte`

## Video (`VideoSection.tsx`) → Partnernetzwerk — Video bleibt
- Button-Labels: „Pause“ / „Abspielen“
- Eyebrow „/ Partnernetzwerk“ · H4: „Ein Ansprechpartner. Ein koordiniertes Netzwerk. Ein durchgängiger Prozess.“
- Logo-Raster ersetzen (Partnerlogos nur mit Freigabe) durch 6 Rollen-Zellen, Raster 2 Spalten × 3 Zeilen (Zellhöhe ~84px statt 120),
  je Zelle Manrope 15px weiß, opacity .85, zentriert, Hairlines wie bisher:
  Projektentwickler & Bauträger · Finanzierung & Banken · Architekten & Fachplaner · Vermietung & Hausverwaltung · Gutachter & Sachverständige · Notariat & Prozesspartner
- Partnerlogo-Bilder werden nicht mehr verwendet.

## Sell (`SellSection.tsx`) → Investment-Check
- Label: „Investment-Check“ · H3: „Finden wir heraus, welche Immobilienstrategie zu Ihrer Situation passt.“
- Text: „Im persönlichen Erstgespräch klären wir Ausgangssituation, Ziele und Finanzierungsrahmen – unverbindlich und ohne pauschale Versprechen.“
- Button: „Investment-Check starten“ → `/kontakt`
- 3 Karten (Icons bleiben):
  1. „Wirtschaftlich geprüft“ — „Standort, Objekt, Kaufpreis, Miete und Kosten werden gemeinsam betrachtet – nicht isoliert.“
  2. „Transparent gerechnet“ — „Finanzierung, Liquidität und Cashflow werden nachvollziehbar dargestellt, inklusive Annahmen und Risiken.“
  3. „Im Netzwerk umgesetzt“ — „Spezialisierte Partner übernehmen Finanzierung, Vermietung und Verwaltung – koordiniert über einen Ansprechpartner.“
- Stats-Zeile: „Ahrensfelde“ — „Hauptsitz“ · „Dresden“ — „Büro Dresden“ · „3“ — „Anlageklassen unter einer Dachmarke“

## Blog (`BlogSection.tsx`) → Wissen
- Kicker „Wissen“ · H2: „Wissen rund um Kapitalanlageimmobilien“ · Button „Zum Wissensbereich“ → `/wissen`
- Karten (Bilder bleiben; Datum ersetzt durch Kategorie):
  1. „Denkmal“ — „Denkmal-AfA: Voraussetzungen, Ablauf und typische Risiken“ → `/wissen`
  2. „Neubau & QNG“ — „QNG-Zertifizierung: Was sie für Kapitalanleger bedeutet“ → `/wissen`
  3. „Bestand“ — „Bestandsimmobilien prüfen: Miete, Hausgeld und Rücklagen“ → `/wissen`

## Contact (`ContactSection.tsx`) → Leadqualifizierung
- H2: „Lassen Sie uns über Ihre Strategie sprechen.“
- Text: „Teilen Sie uns kurz Ihre Ausgangssituation mit. Jacek Wnuk meldet sich persönlich für ein unverbindliches Erstgespräch.“
- Unter dem Text zusätzlich: Link-Button „Direkt per WhatsApp“ (Outline-Pill dunkel, 1px Rahmen rgba(11,31,54,.2), Navy-Text, href `#whatsapp` als Platzhalter)
- Felder (Underline-Stil wie bisher, Labels uppercase):
  Name* | E-Mail* ; Telefon (optional) | Berufsgruppe (Select: Ärztin/Arzt, Apothekerin/Apotheker, Unternehmerin/Unternehmer, Führungskraft, Sonstige) ;
  Investitionsziel (Select: Vermögensaufbau, Altersvorsorge, Laufende Erträge, Steuerliche Gestaltung prüfen, Noch offen) | Bevorzugte Produktart (optional) (Select: Denkmal, Neubau & QNG, Bestand, Noch offen) ;
  Investitionsrahmen (Select: bis 250.000 €, 250.000–500.000 €, 500.000–1 Mio. €, über 1 Mio. €) — volle Breite ;
  Ihre Nachricht (Textarea) ;
  Checkbox: „Ich habe die Datenschutzerklärung gelesen und stimme der Verarbeitung meiner Angaben zur Kontaktaufnahme zu.*“ (Link „Datenschutzerklärung“ → `/datenschutz`)
- Submit: „Anfrage senden“

## Footer (`Footer.tsx`) — Bildband bleibt
- Newsletter-Headline: „Neues zu Projekten, Standorten und Wissen – kompakt per E-Mail.“ · Placeholder „Ihre E-Mail“ · Hinweis „Ihre Daten werden vertraulich behandelt.“
- „Kapitalanlagen“-Spalte statt Common searches, 2 Spalten:
  Spalte 1: Denkmalimmobilien `/denkmalimmobilien` · Neubau & QNG `/neubau-qng` · Bestandsimmobilien `/bestandsimmobilien` · Aktuelle Projekte `/projekte` · Realisierte Projekte `/realisierte-projekte`
  Spalte 2 (Überschrift „Standorte“ darf entfallen, Inhalt als Text): „Hauptsitz: MSH Sachwerte GmbH, Lessingstraße 16, 16356 Ahrensfelde“ · „Büro Dresden: Koschützer Straße 12, 01187 Dresden“ · „Telefon: [folgt]“ · „E-Mail: [folgt]“
- Logo groß: `<MshLogo size="lg" />` (weiß, Trennstrich gold) statt Spirale. Tagline: „Ausgewählte Kapitalanlageimmobilien in Denkmal, Neubau & QNG und Bestand – persönlich geführt durch Jacek Wnuk.“
- Menüs:
  NAVIGATION: Kapitalanlagen · Projekte · Kundenstimmen · Wissen · Über MSH · Kontakt
  MSH: Partner werden `/partner` · Investment-Check `/kontakt` · Impressum `/impressum` · Datenschutz `/datenschutz`
  KONTAKT: Direkt per WhatsApp `#whatsapp` · Termin vereinbaren `/kontakt` · LinkedIn `#` · Instagram `#`
- Copyright: „© 2026 MSH Sachwerte GmbH“ (mobil identisch). Darüber/daneben Hinweis (Manrope 13px, opacity .55):
  „MSH Sachwerte bietet keine individuelle Steuer- oder Rechtsberatung. Steuerliche Rahmenbedingungen werden erläutert; die persönliche Würdigung erfolgt durch befugte Berater.“
