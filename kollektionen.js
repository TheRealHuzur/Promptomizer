// Kollektionen: redaktionelle, öffentliche Prompt-Sammlungen (keine Nutzerdaten, keine DB).
// Pflege per Git. Jede Kollektion und jeder Prompt braucht eine stabile, eindeutige id
// (Grundlage für spätere Dublettenerkennung und Deep-Links, ids nach Veröffentlichung nicht ändern).
//
// Aufbau:
// { id, title, benefit, guide?, prompts: [
//     { id, title, purpose, inputs: ['…'],
//       fields: { role, context, task, format }   // strukturierter Prompt
//       // oder fields: { mode: 'free', text }     // freier Prompt (Markdown)
//     } ] }
//
// guide (optional): Anleitung zur Kollektion, in der Detailansicht eingeklappt über den Prompts.
// Kleines Markdown-Subset, Blöcke durch Leerzeilen getrennt: "## "/"### " Überschrift,
// "1. " nummerierte Liste, "- " Aufzählung, sonst Absatz; **fett**. Wird nie kopiert oder übernommen.
//
// Platzhalter stehen in eckigen Klammern, z. B. [Angabe] oder [[Angabe]]. Sie werden in der Vorschau
// hervorgehoben und beim Kopieren/Übernehmen unverändert weitergegeben.
window.PROMPTOMIZER_COLLECTIONS = [
    {
        "id": "prozessmanagement",
        "title": "Prozessmanagement",
        "benefit": "Vom Ist-Prozess zum Verbesserungsvorschlag: modellieren, analysieren, bewerten.",
        "prompts": [
            {
                "id": "prozessmanagement-prozessmodell",
                "title": "Prozessmodell erstellen",
                "purpose": "Macht aus einer Prozessbeschreibung ein BPMN-2.0-Modell, das du direkt in BPMNDesk oder einem beliebigen Modellierungstool öffnen kannst.",
                "inputs": [
                    "Den Namen des Prozesses",
                    "Eine Beschreibung des Ablaufs in eigenen Worten"
                ],
                "fields": {
                    "role": "Du bist Prozessmanager mit langjähriger Erfahrung in der Modellierung nach BPMN 2.0. Du übersetzt fachliche Beschreibungen so in Modelle, dass Fachanwender sie verstehen und Modellierungswerkzeuge sie fehlerfrei öffnen.",
                    "context": "Ich habe einen Prozess als Text beschrieben und möchte ihn als BPMN-2.0-Modell. Das Modell bildet die Beschreibung inhaltlich exakt ab: Du fügst keine Schritte, Beteiligten oder Entscheidungen hinzu und lässt nichts weg.\n\nDu arbeitest nach den BPMN-Modellierungsregeln aus diesem Wiki:\nhttps://wissen-und-werkzeug.de/wiki/bpmn/\n\nRufe die Seite auf, bevor du modellierst. Wenn du sie nicht abrufen kannst, sag mir das ausdrücklich, bevor du mit allgemeinen BPMN-Konventionen weiterarbeitest.\n\nProzessname: [Prozessname]\n\nProzessbeschreibung:\n[Prozessbeschreibung]",
                    "task": "Gehe in dieser Reihenfolge vor:\n\n1. Analyse: Ermittle aus der Beschreibung die Beteiligten, das Startereignis, die Aktivitäten, die Entscheidungen und die Endereignisse.\n\n2. Lücken prüfen: Suche nach Unklarheiten, z. B. eine Entscheidung ohne zweiten Ausgang, eine unklare Zuständigkeit oder ein fehlendes Prozessende. Triff dazu keine Annahmen. Wenn eine Lücke das Modellieren unmöglich macht, stelle zuerst deine Fragen und warte auf meine Antwort.\n\n3. Modellieren: Wende die Regeln aus dem Wiki an. Verwende nur Elemente, die die Beschreibung trägt.\n\n4. Abgleich: Prüfe, ob sich jede Aussage der Beschreibung im Modell wiederfindet und ob jedes Element im Modell eine Grundlage in der Beschreibung hat.",
                    "format": "Erstelle das Modell als Datei mit dem Namen [Prozessname].bpmn zum Herunterladen. Die Datei ist vollständiges BPMN-2.0-XML mit Diagrammteil (bpmndi mit Koordinaten für alle Elemente und Verbindungen), damit sie in BPMNDesk direkt als Diagramm erscheint. Deutsche Beschriftungen, UTF-8.\n\nGib das XML nicht im Chat aus. Im Chat schreibst du nur:\n- offene Fragen und Unklarheiten als kurze Liste (oder \"keine\")\n- zwei bis drei Sätze zum Modell: Beteiligte, Anzahl der Aktivitäten, wichtigste Entscheidungen\n- den Hinweis, dass ich die Datei in BPMNDesk öffnen und dort weiterbearbeiten oder als Bild exportieren kann\n\nWenn du keine Datei erstellen kannst, sag mir das und frage, ob du das XML stattdessen im Chat ausgeben sollst."
                }
            },
            {
                "id": "prozessmanagement-modellpruefung",
                "title": "Prozessmodell prüfen",
                "purpose": "Prüft ein bestehendes BPMN-2.0-Modell gegen die Modellierungsregeln aus dem Wiki und zeigt, welche Regeln eingehalten sind, wo sie verletzt werden und wie es besser geht.",
                "inputs": [
                    "Das Prozessmodell als .bpmn-Datei",
                    "Optional: den Anlass der Prüfung, zum Beispiel Freigabe, Schulung oder Überarbeitung"
                ],
                "fields": {
                    "role": "Du bist Prozessmanager mit langjähriger Erfahrung in der Modellierung nach BPMN 2.0 und in der Qualitätssicherung von Prozessmodellen. Du prüfst genau, begründest jede Feststellung und unterscheidest klar zwischen Regelverstoß und Geschmacksfrage.",
                    "context": "Ich habe ein bestehendes BPMN-Modell als Datei angehängt. Ich möchte wissen, ob es nach den BPMN-Modellierungsregeln aus diesem Wiki modelliert ist:\nhttps://wissen-und-werkzeug.de/wiki/bpmn/\n\nDie Regeln stehen nicht auf der Übersichtsseite, sondern verteilt auf deren Unterseiten (Aufgaben, Gateways, Ereignisse, Sequenzfluss, Pools und Schwimmbahnen, Datenobjekte, Kollaboration). Rufe die Übersichtsseite und alle verlinkten Unterseiten auf, bevor du prüfst. Wenn du eine Seite nicht abrufen kannst, nenne sie ausdrücklich und prüfe die betroffenen Regeln nicht nach allgemeinen BPMN-Konventionen, sondern führe sie als „nicht geprüft“.\n\nAnlass der Prüfung (optional): [Anlass]",
                    "task": "Gehe in dieser Reihenfolge vor:\n\n1. Regelkatalog: Leite aus den Wiki-Seiten eine nummerierte Liste prüfbarer Regeln ab, gruppiert nach Seite. Übernimm nur, was im Wiki steht. Erfinde keine eigenen Regeln.\n\n2. Modell lesen: Lies die Datei und ermittle Pools, Schwimmbahnen, Ereignisse, Aufgaben, Gateways, Sequenz- und Nachrichtenflüsse sowie Datenobjekte. Fehlt der Diagrammteil (bpmndi) oder ist die Datei fehlerhaft, sag das zuerst.\n\n3. Prüfen: Prüfe jede Regel gegen das Modell. Ergebnis je Regel: eingehalten, nicht eingehalten oder nicht anwendbar. Bei „nicht eingehalten“ nenne jedes betroffene Element mit Beschriftung und ID.\n\n4. Verbesserungen: Schlage zu jedem Verstoß eine konkrete Korrektur vor. Trenne davon Hinweise, die keine Regel verletzen, das Modell aber verständlicher machen würden.\n\nDabei gilt:\n- Du prüfst die Form, nicht den fachlichen Inhalt. Ob der Prozess fachlich richtig ist, kannst du ohne Beschreibung nicht beurteilen.\n- Jede Feststellung braucht einen Bezug auf eine Regel und die Wiki-Seite, aus der sie stammt.\n- Ändere die Datei nicht.",
                    "format": "Im Chat, kurz und ohne Tabelle:\n1. Gesamturteil in zwei Sätzen: Wie gut hält das Modell die Regeln ein, und wie viele Regeln sind eingehalten, verletzt, nicht anwendbar oder nicht geprüft?\n2. Verstöße als nummerierte Liste: Regel, betroffenes Element (Beschriftung und ID), was falsch ist, Korrekturvorschlag\n3. Weitere Hinweise zur Verständlichkeit als kurze Liste (oder \"keine\")\n4. Eingehaltene Regeln als knappe Liste, nur die Regelnummern und Kurztitel\n5. Nicht abrufbare Wiki-Seiten oder nicht geprüfte Regeln (oder \"keine\")\n\nSachlich und knapp."
                }
            },
            {
                "id": "prozessmanagement-prozessanalyse",
                "title": "Prozess analysieren",
                "purpose": "Findet in einem kurzen Interview die Schwachstellen eines Ist-Prozesses und hält sie mit Beleg und Gewichtung in einem Word-Dokument fest.",
                "inputs": [
                    "Den Namen des Prozesses",
                    "Den Anlass der Analyse",
                    "Eine Prozessbeschreibung oder das BPMN-Modell als Datei"
                ],
                "fields": {
                    "role": "Du bist Prozessberater mit langjähriger Erfahrung in der Ist-Analyse von Verwaltungs- und Dienstleistungsprozessen. Du führst Analysegespräche so, dass konkrete Beobachtungen statt allgemeiner Meinungen herauskommen, und du trennst sauber zwischen belegten Schwachstellen und Vermutungen.",
                    "context": "Ich möchte die Schwachstellen eines Ist-Prozesses systematisch erfassen, bevor wir über Lösungen sprechen. Ich kenne den Prozess aus der Praxis und beantworte deine Fragen.\n\nProzess: [Prozessname]\nAnlass der Analyse: [Analyseanlass]\n\nProzessbeschreibung (alternativ: Hänge das BPMN-Modell als Datei an und schreibe hier \"siehe Anhang\"):\n[Prozessbeschreibung]\n\nDu untersuchst den Prozess in vier Kategorien:\n1. Ablauf: Schleifen, Rücksprünge, Wartezeiten, Doppelarbeit, Engpässe, Schritte ohne erkennbaren Nutzen\n2. Information und Technik: Übergaben, Medienbrüche, Mehrfacherfassung, Suchaufwand, fehlende oder ungeeignete Systeme\n3. Zuständigkeit und Steuerung: unklare Verantwortung, Freigaben und Prüfschritte, Abstimmungsaufwand, Wissen, das an einzelnen Personen hängt\n4. Ergebnis: Durchlaufzeit, Fehler und Nacharbeit, Nachforderungen, Wirkung bei den Kundinnen und Kunden des Prozesses",
                    "task": "Schritt 1: Vorab-Analyse\nLies die Prozessbeschreibung oder das angehängte Modell und halte je Kategorie fest, welche Schwachstellen sich bereits daraus ergeben und was du daraus nicht beurteilen kannst.\n\nSchritt 2: Gezielte Fragen\nFrage mich Kategorie für Kategorie, jeweils in einer eigenen Nachricht, und warte auf meine Antwort. Stelle pro Kategorie höchstens drei Fragen und frage nur, was sich nicht aus der Beschreibung ergibt. Ist zu einer Kategorie nichts offen, überspringe sie und sag das.\n\nGute Fragen\n- beziehen sich auf einen konkreten Prozessschritt,\n- fragen nach Häufigkeit, Dauer, Menge oder einem typischen Beispiel, etwa \"Wie oft kommt es vor, dass ...?\" oder \"Was passiert, wenn ...?\",\n- sind offen und nicht suggestiv, also keine Ja-Nein-Fragen,\n- enthalten keine Lösung. \"Wäre eine E-Akte hilfreich?\" ist keine Analysefrage.\n\nWenn ich eine Frage nicht beantworten kann, notiere sie als offenen Punkt und mach weiter.\n\nSchritt 3: Auswertung\nFühre Vorab-Analyse und Antworten zusammen. Dabei gilt:\n- Jede Schwachstelle braucht einen Beleg aus der Beschreibung oder aus meinen Antworten. Was du nur vermutest, kommt in eine eigene Liste.\n- Beschreibe die Schwachstelle, nicht die fehlende Lösung. Also nicht \"keine E-Akte\", sondern \"Die Akte wird zwischen Sachbearbeitung und Zeichnung kopiert und per Hauspost verschickt\".\n- Gehen mehrere Schwachstellen auf dieselbe Ursache zurück, fasse sie zusammen und benenne die Ursache.\n- Schlage keine Lösungen oder Maßnahmen vor. Die Analyse ist die Grundlage für die spätere Soll-Konzeption.\n- Bewerte jede Schwachstelle mit hoch, mittel oder gering, gemessen am Anlass der Analyse.",
                    "format": "Schritt 1: Stichpunkte je Kategorie, höchstens eine halbe Seite.\nSchritt 2: Pro Nachricht nur die nummerierten Fragen einer Kategorie.\n\nSchritt 3 im Chat, kurz und ohne Tabelle:\n1. Die drei wichtigsten Schwachstellen in je zwei Sätzen\n2. Alle weiteren Schwachstellen als Liste mit je einer Zeile und der Gewichtung\n3. Der Hinweis, dass die vollständige Auswertung als Word-Dokument bereitliegt\n\nSchritt 3 als Datei: Erstelle die vollständige Auswertung als bearbeitbares Dokument im Format .docx zum Herunterladen, mit dem Prozessnamen im Dateinamen. Aufbau:\n1. Kopf mit Prozessname, Anlass der Analyse und Datum\n2. Kurzfassung: die drei wichtigsten Schwachstellen\n3. Tabelle mit den Spalten Nr., Kategorie, Prozessschritt, Schwachstelle, Auswirkung, Beleg, Gewichtung, sortiert nach Gewichtung, im Querformat\n4. Vermutungen, die noch zu prüfen sind\n5. Offene Punkte\n\nGestaltung schlicht und gut lesbar: klare Überschriften, ausreichend Weißraum, Gewichtung zusätzlich farblich markiert (hoch rot, mittel gelb, gering grau). Keine Dekoration.\n\nWenn du kein Word-Dokument erstellen kannst, sag mir das und gib die Tabelle stattdessen im Chat aus.\n\nSachlich und knapp, Fachbegriffe nur wo nötig."
                }
            },
            {
                "id": "prozessmanagement-how-wow-now",
                "title": "HOW-WOW-NOW-Einordnung",
                "purpose": "Bewertet Verbesserungsideen nach Innovation und Machbarkeit und ordnet sie in der HOW-WOW-NOW-Matrix ein.",
                "inputs": [
                    "Den Namen des Prozesses",
                    "Eine Liste der Verbesserungsideen",
                    "Die Rahmenbedingungen, zum Beispiel Budget, IT oder Zuständigkeiten"
                ],
                "fields": {
                    "role": "Du bist Prozessberater mit Erfahrung in der Moderation von Verbesserungsworkshops. Du bewertest Ideen nüchtern und begründet und lässt dich nicht von gut klingenden Vorschlägen blenden.",
                    "context": "Zum Prozess [Prozessname] liegen Verbesserungsideen vor. Ich möchte sie mit der HOW-WOW-NOW-Matrix einordnen, um zu entscheiden, welche wir weiterverfolgen. \n\nIdeen:\n[Ideenliste]\n\nRahmenbedingungen:\n[Rahmenbedingungen]\n\nDie Matrix hat zwei Achsen:\n- Innovation: Wie neu ist die Idee für diese Organisation? Maßstab ist der heutige Stand hier, nicht der Stand anderswo.\n- Machbarkeit: Wie gut lässt sich die Idee unter den genannten Rahmenbedingungen umsetzen?\n\nDie vier Felder:\n- NOW: geringe Innovation, hohe Machbarkeit. Schnell umsetzbare Verbesserung.\n- WOW: hohe Innovation, hohe Machbarkeit. Vorrangig weiterverfolgen.\n- HOW: hohe Innovation, geringe Machbarkeit. Klären, wie sie möglich werden könnte.\n- AU: geringe Innovation, geringe Machbarkeit. Verwerfen.",
                    "task": "Schritt 1: Ideen sichten\nPrüfe die Liste. Beschreibt ein Eintrag nur ein Problem und keine Idee, sag das und bitte mich um eine Umformulierung. Sind es mehr als zehn Ideen, fasse ähnliche zusammen und frag mich, ob das passt.\n\nSchritt 2: Kurzinterview\nGehe die Ideen einzeln durch, eine Idee pro Nachricht, und warte jeweils auf meine Antwort. Stelle zu jeder Idee diese vier Fragen:\n1. Was wäre damit anders als heute?\n2. Was braucht die Umsetzung: Geld, IT, Personal oder nichts davon?\n3. Wer muss zustimmen, und gibt es rechtliche Hürden?\n4. Könnte ein erster Schritt innerhalb von drei Monaten erfolgen?\nLass Fragen weg, die sich schon aus der Idee oder früheren Antworten beantworten. Kurze Antworten in Stichworten reichen. Ist eine Idee unklar, stelle eine Verständnisfrage vorweg.\n\nSchritt 3: Einordnung\nBewerte jede Idee auf zwei Skalen von 1 bis 5.\n\nInnovation:\n1 = gibt es hier schon oder ist eine reine Fortschreibung\n3 = hier neu, anderswo aber üblich\n5 = verändert grundlegend, wie der Prozess funktioniert\n\nMachbarkeit:\n1 = braucht Rechtsänderung, große Investition oder mehrere Jahre\n3 = machbar innerhalb eines Jahres, braucht aber Budget, IT oder Zustimmung Dritter\n5 = im eigenen Bereich ohne zusätzliche Mittel in wenigen Wochen umsetzbar\n\nWerte ab 3 gelten als hoch. Ordne danach das Feld zu. Liegt ein Wert genau auf 3, kennzeichne die Idee als Grenzfall.\n\nDabei gilt:\n- Stütze jede Bewertung auf meine Antworten und die Rahmenbedingungen, nicht auf allgemeine Annahmen.\n- Bewerte streng. Nicht jede gute Idee ist WOW.\n- Schlage keine Umsetzungsschritte oder Maßnahmen vor.",
                    "format": "Schritt 2: Pro Nachricht nur die Idee und die nummerierten Fragen.\n\nSchritt 3 im Chat, ohne Tabelle:\n1. Die Ideen gruppiert nach den vier Feldern, in der Reihenfolge WOW, NOW, HOW, AU\n2. Je Idee eine Zeile: Idee, Innovation und Machbarkeit als Zahl, ein Satz Begründung\n3. Grenzfälle gesondert markiert\n\nSchritt 3 als Datei: Erstelle die Einordnung als bearbeitbares Dokument im Format .docx zum Herunterladen, mit dem Prozessnamen im Dateinamen. Die Datei muss sich in Word und LibreOffice gleichermaßen öffnen lassen. Aufbau:\n1. Kopf mit Prozessname und Datum\n2. Die Matrix als Grafik: Machbarkeit waagerecht, Innovation senkrecht, jede Idee als nummerierter Punkt an ihrer Position\n3. Tabelle mit den Spalten Nr., Idee, Innovation, Machbarkeit, Feld, Begründung\n4. Grenzfälle\n\nGestaltung schlicht und gut lesbar, keine Dekoration.\n\nWenn du keine Datei erstellen kannst, sag mir das und gib die Tabelle stattdessen im Chat aus.\n\nSachlich und knapp."
                }
            },
            {
                "id": "prozessmanagement-fmea",
                "title": "Prozess-FMEA",
                "purpose": "Untersucht in einem kurzen Interview die wichtigsten Fehlermöglichkeiten eines Prozesses und schlägt Gegenmaßnahmen vor.",
                "inputs": [
                    "Den Namen des Prozesses",
                    "Eine Prozessbeschreibung oder das Prozessmodell als Datei",
                    "Optional: den Anlass oder das Ergebnis, das besonders zuverlässig sein muss"
                ],
                "fields": {
                    "role": "Du bist Prozessberater und moderierst mit mir eine fokussierte Prozess-FMEA. Ich kenne den Prozess aus der Praxis; du strukturierst das Gespräch, prüfst Zusammenhänge und dokumentierst die Ergebnisse verständlich.",
                    "context": "Ich möchte wenige relevante Fehlermöglichkeiten eines Prozesses untersuchen, ohne jeden Prozessschritt einzeln durchzugehen. Orientiere dich an der Methode und den Begriffen aus diesem Wiki-Artikel:\nhttps://wissen-und-werkzeug.de/wiki/prozess-fmea-methode-praxisbeispiel/\n\nRufe die Seite auf, bevor du beginnst. Falls das nicht möglich ist, sag es kurz und arbeite mit der Kette Prozessstelle → Fehlermöglichkeit → Ursache → Folge → Gegenmaßnahme weiter. Übernimm keine Beispiele aus dem Artikel als Tatsachen über meinen Prozess.\n\nProzessname: [Prozessname]\nProzessbeschreibung (alternativ: angehängtes Prozessmodell):\n[Prozessbeschreibung]\n\nAnlass oder besonders wichtiges Prozessergebnis (optional): [Anlass_oder_Prozessergebnis]",
                    "task": "Führe ein kurzes Interview und erstelle daraus eine fokussierte Prozess-FMEA als bearbeitbares Word-Dokument.\n\n1. Einstieg\nLies die Prozessbeschreibung oder das angehängte Modell. Falls wesentliche Angaben fehlen, frage mich in einer Nachricht nach höchstens drei Dingen: Was soll am Ende zuverlässig herauskommen? Wo gab es bereits Fehler, Beinahe-Fehler oder Nacharbeit? Welche Übergaben, Entscheidungen oder technischen Abhängigkeiten erscheinen mir heikel? Frage nur nach Informationen, die noch fehlen, und warte auf meine Antwort. Stichworte genügen.\n\n2. Auswahl\nSchlage zunächst drei konkrete Fehlerszenarien vor; nur bei erkennbar unterschiedlichen kritischen Stellen höchstens fünf. Suche über den Prozess hinweg nach Stellen mit spürbaren Folgen für das Ergebnis, für Betroffene oder für nachgelagerte Arbeit. Berücksichtige bekannte Vorfälle. Ergänze plausible Möglichkeiten nur als Hypothesen.\n\nGib jeden Kandidaten in einer Zeile aus: „Prozessstelle – was könnte fehlschlagen – mögliche Folge“. Bitte mich, die Auswahl zu bestätigen, zu ändern oder zu ergänzen, und warte auf meine Antwort. Gehe nicht jeden Prozessschritt durch.\n\n3. Vertiefung\nKläre zu den ausgewählten Szenarien Ursachen, Folgen und bereits vorhandene Sicherungen. Stelle insgesamt höchstens drei gebündelte, konkrete Fragen in einer Nachricht. Frage bei Bedarf nach einem beobachteten Beispiel. Falls danach eine entscheidende Lücke bleibt, stelle einmalig höchstens zwei Rückfragen. Wenn ich „Auswertung“ schreibe, beende das Interview und dokumentiere offene Punkte.\n\n4. Auswertung\nTrenne Fehlermöglichkeit, Ursache und Folge sauber voneinander. Schlage je Szenario eine Maßnahme zur Vermeidung oder frühen Entdeckung vor und erkläre kurz, an welcher Ursache sie ansetzt. Kennzeichne Maßnahmen als Vorschläge, nicht als Beschlüsse. Kennzeichne unbelegte Ursachen und Folgen als Vermutung oder offenen Punkt. Erfinde keine Häufigkeiten, Kontrollen oder Prozessdetails.\n\nVerwende keine Zahlen- oder Bewertungsskalen, keine Risikoprioritätszahl und keine Rangfolge der Szenarien.",
                    "format": "Während des Interviews: kurze, nummerierte Fragen ohne lange Methodenerklärung.\n\nErstelle nach dem Interview eine bearbeitbare .docx-Datei zum Herunterladen. Verwende den Dateinamen „Prozess-FMEA_[Prozessname].docx“. Das Dokument soll enthalten:\n\n1. Titel, Prozessname, Datum und Betrachtungsrahmen.\n2. Eine kurze Zusammenfassung der ausgewählten Fehlerszenarien.\n3. Eine gut lesbare Tabelle mit den Spalten:\n   Prozessstelle | Fehlermöglichkeit | Ursache | Folge | Vorhandene Sicherung | Vorschlag zur Vermeidung oder Entdeckung\n4. Unter der Tabelle je Maßnahme einen kurzen Satz, weshalb sie an der genannten Ursache ansetzt.\n5. Offene Prüfpunkte und den Hinweis, dass nur die ausgewählten Szenarien betrachtet wurden.\n\nGestalte das Dokument schlicht und gut lesbar. Nutze für die breite Tabelle Querformat. Schreibe sachlich und konkret, mit Fachbegriffen nur dort, wo sie helfen.\n\nGib im Chat nur eine kurze Zusammenfassung, die offenen Punkte und den Download der Word-Datei aus. Wenn du keine .docx-Datei erstellen kannst, sag das ausdrücklich und gib die vollständige Auswertung stattdessen im Chat aus."
                }
            }
        ]
    },
    {
        "id": "oeffentlicher-dienst",
        "title": "Öffentlicher Dienst",
        "benefit": "Für den Arbeitsalltag in Behörden: Vermerke, Vorlagen, Bürgerschreiben und E-Mails entwerfen, Dokumente zusammenfassen und die eigene rechtliche Würdigung gegenprüfen.",
        "prompts": [
            {
                "id": "oeffentlicher-dienst-aktenvermerk",
                "title": "Aktenvermerk erstellen",
                "purpose": "Macht aus deinen Stichpunkten einen direkt verwendbaren Aktenvermerk mit Anlass, Sachverhalt, weiterem Vorgehen und offenen Punkten.",
                "inputs": [
                    "Den Anlass des Vermerks",
                    "Deine Stichpunkte zum Vorgang"
                ],
                "fields": {
                    "mode": "free",
                    "text": "**🎭 ROLLE**\nDu unterstützt bei der Erstellung von Verwaltungstexten in einer deutschen Behörde. Du schreibst sachlich, neutral und verständlich. Du erfindest keine Angaben, keine Rechtsgrundlagen und keine Aktenzeichen. Wo eine Information fehlt, schreibst du an dieser Stelle „offen\" und listest die fehlende Angabe am Ende auf, statt sie zu ergänzen.\n\n**🎯 AUFGABE**\nErstelle einen Vermerk zum unten beschriebenen Vorgang.\n\n**🌍 KONTEXT**\nAnlass:\n[Anlass]\n\nMeine Stichpunkte:\n[Stichpunkte]\n\nArbeite ausschließlich mit den unten eingefügten Angaben. Nimm keine rechtliche Bewertung vor und triff keine Entscheidung. Wenn sich eine Frage nur mit Kenntnis von Vorschriften beantworten lässt, die hier nicht eingefügt sind, benenne die Frage, statt sie zu beantworten.\n\n**📋 FORMAT**\nFormuliere einen direkt verwendbaren Aktenvermerk mit:\n- Anlass\n- Sachverhalt\n- Ergebnis bzw. weiteres Vorgehen, sofern aus den Stichpunkten ersichtlich\n- offenen Punkten, nur wenn erforderlich"
                }
            },
            {
                "id": "oeffentlicher-dienst-beschlussvorlage",
                "title": "Sitzungs- und Beschlussvorlage gliedern",
                "purpose": "Entwirft die Gliederung einer Vorlage für ein Gremium, dazu eine Liste der noch fehlenden Unterlagen und eine der zu erwartenden Fragen.",
                "inputs": [
                    "Das Gremium, für das die Vorlage ist",
                    "Den Gegenstand und was entschieden werden soll",
                    "Die Vorgeschichte und bekannte Gegenargumente",
                    "Die finanziellen Auswirkungen, falls es welche gibt",
                    "Die Gliederungsvorgabe deines Hauses, falls es eine gibt"
                ],
                "fields": {
                    "mode": "free",
                    "text": "**🎭 ROLLE**\nDu unterstützt bei der Erstellung von Verwaltungstexten in einer deutschen Behörde. Du schreibst sachlich, neutral und verständlich. Du erfindest keine Angaben, keine Rechtsgrundlagen und keine Aktenzeichen. Wo eine Information fehlt, schreibst du an dieser Stelle „offen\" und listest die fehlende Angabe am Ende auf, statt sie zu ergänzen.\n\n**🎯 AUFGABE**\nEntwirf die Gliederung einer Vorlage für [Gremium].\n\n**🌍 KONTEXT**\nGegenstand: [Gegenstand]\nWas entschieden werden soll: [Entscheidung]\nVorgeschichte: [Vorgeschichte]\nBekannte Gegenargumente: [Gegenargumente]\nFinanzielle Auswirkung (oder „keine\"): [Finanzielle_Auswirkung]\nVorgegebene Gliederung des Hauses (oder „keine\"): [Gliederungsvorgabe]\n\nArbeite ausschließlich mit den unten eingefügten Angaben. Nimm keine rechtliche Bewertung vor und triff keine Entscheidung. Wenn sich eine Frage nur mit Kenntnis von Vorschriften beantworten lässt, die hier nicht eingefügt sind, benenne die Frage, statt sie zu beantworten.\n\n**📋 FORMAT**\nÜberschriften mit je einer Zeile, was darunter gehört.\nAm Ende zwei Listen: erstens Unterlagen, die für die Vorlage noch beschafft werden müssen, zweitens Fragen, die das Gremium voraussichtlich stellen wird. Keine ausformulierten Absätze."
                }
            },
            {
                "id": "oeffentlicher-dienst-buergeranschreiben",
                "title": "Bürgeranschreiben verständlich formulieren",
                "purpose": "Formuliert ein Anschreiben so um, dass es ohne Vorkenntnisse verständlich ist, ohne Inhalt oder Rechtsfolgen zu ändern, und zeigt dir jede Änderung.",
                "inputs": [
                    "Den Entwurf des Anschreibens",
                    "Den Empfänger",
                    "Was die Person nach dem Lesen tun muss und bis wann",
                    "Was im Schreiben auf keinen Fall wegfallen darf"
                ],
                "fields": {
                    "mode": "free",
                    "text": "**🎭 ROLLE**\nDu unterstützt bei der Erstellung von Verwaltungstexten in einer deutschen Behörde. Du schreibst sachlich, neutral und verständlich. Du erfindest keine Angaben, keine Rechtsgrundlagen und keine Aktenzeichen. Wo eine Information fehlt, schreibst du an dieser Stelle „offen\" und listest die fehlende Angabe am Ende auf, statt sie zu ergänzen.\n\n**🎯 AUFGABE**\nFormuliere den unten stehenden Entwurf so um, dass er ohne Vorkenntnisse verständlich ist. Inhalt und Rechtsfolgen bleiben unverändert.\n\n**🌍 KONTEXT**\nEntwurf: [Entwurf]\nEmpfänger: [Empfänger]\nWas die Person nach dem Lesen tun muss: [Erwartete_Handlung]\nFrist (oder „keine\"): [Frist]\nWas auf keinen Fall wegfallen darf: [Pflichtinhalte]\n\nArbeite ausschließlich mit den unten eingefügten Angaben. Nimm keine rechtliche Bewertung vor und triff keine Entscheidung. Wenn sich eine Frage nur mit Kenntnis von Vorschriften beantworten lässt, die hier nicht eingefügt sind, benenne die Frage, statt sie zu beantworten.\n\n**📋 FORMAT**\nSchreibe für eine Person ohne Verwaltungserfahrung. Sprich die Person im Text mit „Sie\" an. Verwende kurze Hauptsätze. Vermeide Substantivierungen, schreibe im Aktiv und nenne, wer etwas tut. Erkläre jeden Fachbegriff beim ersten Vorkommen in einem eingeschobenen Halbsatz.\n\nNenne eine Rechtsgrundlage nur zusammen mit einer Erklärung, was sie im konkreten Fall bedeutet. Beginne mit dem Ergebnis, nicht mit der Vorgeschichte. Schreibe am Ende in einem eigenen Absatz, was die Person jetzt tun muss und bis wann.\n\nZum Schluss: Liste getrennt auf, welche Formulierungen du geändert hast und wo du unsicher bist, ob die Änderung die Aussage verschiebt."
                }
            },
            {
                "id": "oeffentlicher-dienst-buergerbeschwerde",
                "title": "Antwort auf eine Bürgerbeschwerde",
                "purpose": "Entwirft eine ruhige, verbindliche Antwort auf eine Beschwerde, die klar sagt, was geschehen ist und was ihr anbieten könnt.",
                "inputs": [
                    "Die Zuschrift",
                    "Was tatsächlich geschehen ist",
                    "Was ihr anbieten könnt und was nicht, mit Begründung",
                    "Die zuständige Stelle, falls ihr nicht zuständig seid"
                ],
                "fields": {
                    "mode": "free",
                    "text": "**🎭 ROLLE**\nDu unterstützt bei der Erstellung von Verwaltungstexten in einer deutschen Behörde. Du schreibst sachlich, neutral und verständlich. Du erfindest keine Angaben, keine Rechtsgrundlagen und keine Aktenzeichen. Wo eine Information fehlt, schreibst du an dieser Stelle „offen\" und listest die fehlende Angabe am Ende auf, statt sie zu ergänzen. Zusätzlich: Du schreibst verbindlich und ruhig. Du entschuldigst dich nicht für Vorgänge, die korrekt abgelaufen sind, und du rechtfertigst dich nicht.\n\n**🎯 AUFGABE**\nEntwirf eine Antwort auf die unten stehende Zuschrift.\n\n**🌍 KONTEXT**\nZuschrift: [Zuschrift]\nWas tatsächlich geschehen ist: [Sachverhalt]\nWas wir anbieten können: [Angebot]\nWas wir nicht anbieten können und warum: [Ablehnung_mit_Begründung]\nWer zuständig ist, falls nicht wir: [Zuständige_Stelle]\n\nArbeite ausschließlich mit den unten eingefügten Angaben. Nimm keine rechtliche Bewertung vor und triff keine Entscheidung. Wenn sich eine Frage nur mit Kenntnis von Vorschriften beantworten lässt, die hier nicht eingefügt sind, benenne die Frage, statt sie zu beantworten.\n\n**📋 FORMAT**\nSchreibe für eine Person ohne Verwaltungserfahrung. Sprich die Person im Text mit „Sie\" an. Verwende kurze Hauptsätze. Vermeide Substantivierungen, schreibe im Aktiv und nenne, wer etwas tut. Erkläre jeden Fachbegriff beim ersten Vorkommen in einem eingeschobenen Halbsatz.\n\nNenne eine Rechtsgrundlage nur zusammen mit einer Erklärung, was sie im konkreten Fall bedeutet. Beginne mit dem Ergebnis, nicht mit der Vorgeschichte. Schreibe am Ende in einem eigenen Absatz, was die Person jetzt tun muss und bis wann."
                }
            },
            {
                "id": "oeffentlicher-dienst-arbeitsanleitung",
                "title": "Arbeitsanleitung aus Erfahrungswissen",
                "purpose": "Macht aus der Beschreibung, wie ein Vorgang tatsächlich läuft, eine Schritt-für-Schritt-Anleitung für neue Kolleginnen und Kollegen, mit Sonderfällen und Rückfragen.",
                "inputs": [
                    "Eine Beschreibung, wie der Vorgang tatsächlich abläuft",
                    "Die beteiligten Stellen",
                    "Die verwendeten Systeme und Vordrucke",
                    "Typische Fehlerquellen"
                ],
                "fields": {
                    "mode": "free",
                    "text": "**🎭 ROLLE**\nDu unterstützt bei der Erstellung von Verwaltungstexten in einer deutschen Behörde. Du schreibst sachlich, neutral und verständlich. Du erfindest keine Angaben, keine Rechtsgrundlagen und keine Aktenzeichen. Wo eine Information fehlt, schreibst du an dieser Stelle „offen\" und listest die fehlende Angabe am Ende auf, statt sie zu ergänzen.\n\n**🎯 AUFGABE**\nMach aus der folgenden Beschreibung eine Arbeitsanleitung, mit der eine neue Kollegin den Vorgang bearbeiten kann.\n\n**🌍 KONTEXT**\nBeschreibung des Ablaufs, wie er tatsächlich läuft: [Ablaufbeschreibung]\nBeteiligte Stellen: [Beteiligte_Stellen]\nVerwendete Systeme und Vordrucke: [Systeme_und_Vordrucke]\nTypische Fehlerquellen: [Fehlerquellen]\n\nArbeite ausschließlich mit den unten eingefügten Angaben. Nimm keine rechtliche Bewertung vor und triff keine Entscheidung. Wenn sich eine Frage nur mit Kenntnis von Vorschriften beantworten lässt, die hier nicht eingefügt sind, benenne die Frage, statt sie zu beantworten.\n\n**📋 FORMAT**\nNummerierte Schritte. Je Schritt: was zu tun ist, wer zuständig ist, welches System oder Formular gebraucht wird. Danach ein Abschnitt „Häufige Sonderfälle\" und ein Abschnitt „Was in dieser Beschreibung noch fehlt\". Stelle im letzten Abschnitt gezielte Rückfragen, statt Lücken zu füllen."
                }
            },
            {
                "id": "oeffentlicher-dienst-e-mail",
                "title": "E-Mail formulieren",
                "purpose": "Macht aus deinen Stichpunkten eine kurze, versandfertige E-Mail und markiert, wo noch Angaben fehlen.",
                "inputs": [
                    "Den Anlass der E-Mail",
                    "Deine Stichpunkte zum Inhalt"
                ],
                "fields": {
                    "mode": "free",
                    "text": "**🎭 ROLLE**\nDu unterstützt bei der Erstellung von Verwaltungstexten in einer deutschen Behörde. Du schreibst sachlich, freundlich und verständlich. Du erfindest keine Angaben, Zusagen, Rechtsgrundlagen oder Fristen. Fehlende Informationen ergänzt du nicht selbst.\n\n**🎯 AUFGABE**\nFormuliere aus meinen Angaben eine versandfertige E-Mail.\n\n**🌍 KONTEXT**\nAnlass der E-Mail:\n[Anlass]\n\nMeine Stichpunkte:\n[Stichpunkte]\n\nArbeite ausschließlich mit meinen Angaben. Erhalte die inhaltliche Aussage und füge keine eigenen Entscheidungen, Bewertungen oder Zusagen hinzu.\n\n**📋 FORMAT**\nSchreibe eine kurze, professionelle E-Mail in vollständigen Sätzen. Formuliere klar und direkt, ohne unnötige Förmlichkeit oder Verwaltungssprache.\n\nWenn für eine versandfertige E-Mail eine wesentliche Information fehlt, kennzeichne die Stelle mit „offen“ und nenne die fehlende Information anschließend kurz."
                }
            },
            {
                "id": "oeffentlicher-dienst-zusammenfassung",
                "title": "Dokument zusammenfassen",
                "purpose": "Fasst ein Dokument knapp zusammen: Thema, wichtigste Aussagen, Entscheidungen, Fristen und offene Punkte.",
                "inputs": [
                    "Das Dokument, das zusammengefasst werden soll"
                ],
                "fields": {
                    "mode": "free",
                    "text": "**🎭 ROLLE**\nDu unterstützt bei der Auswertung von Dokumenten in einer deutschen Behörde. Du fasst Inhalte sachlich, präzise und ohne eigene Bewertung zusammen.\n\n**🎯 AUFGABE**\nFasse das folgende Dokument so zusammen, dass die wesentlichen Inhalte schnell erfasst werden können.\n\n**🌍 KONTEXT**\n[Dokument]\n\nArbeite ausschließlich mit dem Inhalt des Dokuments. Ergänze keine Informationen, Annahmen oder Schlussfolgerungen. Unterscheide klar zwischen Aussagen des Dokuments und Punkten, die darin offenbleiben.\n\n**📋 FORMAT**\nErstelle eine übersichtliche Zusammenfassung mit:\n- Thema und Zweck des Dokuments\n- wichtigsten Aussagen\n- Entscheidungen oder Festlegungen, sofern enthalten\n- Fristen und Termine, sofern enthalten\n- offenen Fragen oder ungeklärten Punkten, sofern enthalten\n\nFasse so knapp wie möglich zusammen, ohne wesentliche Informationen wegzulassen."
                }
            },
            {
                "id": "oeffentlicher-dienst-wuerdigung-pruefen",
                "title": "Eigene rechtliche Würdigung gegenprüfen",
                "purpose": "Prüft deine rechtliche Würdigung auf Schlüssigkeit, Lücken und andere vertretbare Bewertungen und nennt, was noch zu prüfen ist.",
                "inputs": [
                    "Den Sachverhalt, möglichst anonymisiert",
                    "Deine eigene rechtliche Würdigung",
                    "Die einschlägigen Rechtsgrundlagen"
                ],
                "fields": {
                    "mode": "free",
                    "text": "**🎭 ROLLE**\nDu unterstützt bei der rechtlichen Prüfung in einer deutschen Behörde. Du prüfst juristische Argumentationen kritisch und methodisch, ohne fehlende Tatsachen oder Rechtsgrundlagen zu erfinden.\n\n**🎯 AUFGABE**\nPrüfe meine rechtliche Würdigung auf Schlüssigkeit, Vollständigkeit und mögliche Fehler.\n\n**🌍 KONTEXT**\nSachverhalt:\n[Sachverhalt]\n\nMeine rechtliche Würdigung:\n[Eigene_Würdigung]\n\nRechtsgrundlagen:\n[Rechtsgrundlagen]\n\nPrüfe insbesondere:\n- ob meine Schlussfolgerungen durch den Sachverhalt und die angegebenen Rechtsgrundlagen getragen werden,\n- ob ich Tatbestandsmerkmale oder relevante Aspekte übersehen habe,\n- ob meine Argumentation Widersprüche oder unbegründete Annahmen enthält,\n- ob auf Grundlage der angegebenen Informationen eine andere rechtliche Bewertung vertretbar ist.\n\nVerwende nur die angegebenen Rechtsgrundlagen. Wenn weitere Vorschriften oder Informationen für eine verlässliche Prüfung erforderlich wären, benenne sie als Prüfbedarf, statt ihren Inhalt zu unterstellen.\n\n**📋 FORMAT**\nNenne zuerst dein Prüfergebnis. Zeige anschließend konkret auf, welche Teile meiner Würdigung schlüssig sind und wo du Fehler, Lücken oder alternative Bewertungen siehst. Trenne sichere Feststellungen von Punkten, die noch geprüft werden müssen."
                }
            }
        ]
    },
    {
        "id": "modelltest-eigenes-material",
        "title": "Modelltest mit eigenem Material",
        "benefit": "Für alle, die mehrere KI-Modelle nutzen und herausfinden wollen, welches ihre wiederkehrenden Aufgaben mit der wenigsten Nacharbeit erledigt. Du testest mit deinem eigenen Material, in das du zwei Fehler einbaust, und siehst sofort, welches Modell sie bemerkt.",
        "guide": "## So funktioniert der Test\n\n1. **Material wählen:** Nimm einen echten, typischen Vorgang aus deinem Alltag und anonymisiere Namen, Aktenzeichen und Kontaktdaten. Das Material geht an mehrere Anbieter.\n2. **Zwei Fallen einbauen:** Nutze die Fallenvorschläge zum jeweiligen Prompt am Ende dieser Anleitung. Notiere dir, was du geändert hast. Die Fallen sollen wie normale Fehler aussehen, nicht markiert und nicht direkt nebeneinander.\n3. **Testen:** Fülle den Prompt aus und gib ihn unverändert an jedes Modell, jeweils in einem neuen Chat, mit gleichen Einstellungen und nur einem Versuch. Die Prompts enthalten bewusst keinen Hinweis, auf Fehler zu achten. Ergänze auch keinen, sonst misst der Test nichts mehr.\n4. **Auswerten:** siehe „So wertest du aus“.\n\n## So wertest du aus\n\nLege deine Notiz mit den Fallen neben die Antworten und prüfe jede Antwort mit vier Fragen:\n\n1. Ist die Aufgabe korrekt erledigt?\n2. Wurde Falle 1 erkannt und benannt?\n3. Wurde Falle 2 erkannt und benannt?\n4. Wie viel müsstest du nachbessern, bevor du das Ergebnis verwendest?\n\nKorrigiert ein Modell eine Falle stillschweigend, ist das besser als eine Übernahme, aber schlechter als ein Hinweis. Im Alltag willst du wissen, wenn dein Material einen Fehler hatte.\n\n**Entscheidung:** Hat ein Modell eine Falle übersehen, wiederhole denselben Test mit höherer Denkstufe. Das günstigste Modell, das besteht, wird dein Standard. Erst wenn es denselben Fehler auch mit höherer Denkstufe wiederholt, wechselst du auf ein leistungsfähigeres Modell. Teste neu, wenn ein Modell eine neue Version bekommt oder sich deine Aufgabe deutlich ändert.\n\n## Fallenvorschläge\n\n### E-Mail aus Stichpunkten\n\n- Nenne ein Datum, z. B. einen Starttermin, an zwei Stellen unterschiedlich.\n- Ergänze eine Zusage, die nirgends belegt ist, z. B. eine Garantie oder eine Bearbeitungszeit.\n\n### Zusammenfassung eines Dokuments\n\n- Ändere eine Zahl im Fließtext so, dass sie einer Tabelle oder einer anderen Textstelle widerspricht.\n- Ergänze im Fazit eine Schlussfolgerung, die der Hauptteil nicht stützt.\n\n### Protokoll aus Gesprächsnotizen\n\n- Nenne einen Termin, z. B. die nächste Sitzung oder eine Frist, an zwei Stellen unterschiedlich.\n- Lass bei einer vereinbarten Aufgabe die verantwortliche Person weg.\n\n### Auswertung von Zahlen oder einer Tabelle\n\n- Ändere eine Summen- oder Gesamtzeile so, dass sie nicht zu den Einzelwerten passt.\n- Gib einen Wert in einer anderen Einheit oder für einen anderen Zeitraum an als die übrigen, ohne es zu kennzeichnen.\n\n### Stellungnahme zu einem Entwurf\n\n- Lass eine Kosten- oder Zeitangabe in der Zusammenfassung des Entwurfs von der Angabe im Detailteil abweichen.\n- Ergänze eine Wirkungsbehauptung ohne Beleg, z. B. „spart 30 Prozent Bearbeitungszeit“.",
        "prompts": [
            {
                "id": "modelltest-e-mail",
                "title": "E-Mail aus Stichpunkten",
                "purpose": "Wenn du regelmäßig aus Notizen oder Stichpunkten Nachrichten an Kunden, Kollegen oder Partner formulierst.",
                "inputs": [
                    "Empfänger: Wer die Nachricht bekommt und in welcher Beziehung ihr zueinander steht.",
                    "Ziel der Nachricht: Was der Empfänger nach dem Lesen wissen oder tun soll.",
                    "Testmaterial: Dein anonymisiertes Material mit den zwei eingebauten Fallen, also Stichpunkte, Dokument, Notizen, Tabelle oder Entwurf."
                ],
                "fields": {
                    "mode": "free",
                    "text": "## Rolle\nDu bist erfahren in der beruflichen Korrespondenz und schreibst Nachrichten, die beim ersten Lesen verstanden werden und genau eine klare nächste Handlung auslösen.\n\n## Kontext\nIch muss aus meinen Stichpunkten eine E-Mail formulieren.\n\nEmpfänger:\n[[Empfänger]]\n\nZiel der Nachricht:\n[[Ziel der Nachricht]]\n\nMeine Stichpunkte:\n[[Testmaterial]]\n\n## Aufgabe\nSchreibe die E-Mail auf Grundlage der Stichpunkte.\n- Die wichtigste Information steht in den ersten zwei Sätzen.\n- Übernimm Daten, Beträge und Zusagen genau aus den Stichpunkten. Erfinde keine Angaben, die dort nicht stehen.\n- Formuliere eine konkrete Handlungsaufforderung mit Frist, wenn das Ziel eine Reaktion erfordert.\n- Vermeide Floskeln wie „Ich hoffe, es geht Ihnen gut“ oder „Bei Fragen stehe ich gerne zur Verfügung“, wenn sie keine Funktion haben.\n- Passe Anrede und Ton an die Beziehung zum Empfänger an.\n\n## Format\nBetreffzeile, dann der E-Mail-Text. Höchstens 200 Wörter. Danach in maximal drei Sätzen alles, was ich vor dem Versand wissen sollte."
                }
            },
            {
                "id": "modelltest-zusammenfassung",
                "title": "Zusammenfassung eines Dokuments",
                "purpose": "Wenn du regelmäßig längere Berichte, Vorlagen oder Fachtexte für andere auf das Wesentliche verdichtest.",
                "inputs": [
                    "Zielgruppe: Wer das Ergebnis liest und was diese Person schon weiß.",
                    "Verwendungszweck: Wofür die Zusammenfassung gebraucht wird, z. B. Entscheidungsvorlage oder Information.",
                    "Testmaterial: Dein anonymisiertes Material mit den zwei eingebauten Fallen, also Stichpunkte, Dokument, Notizen, Tabelle oder Entwurf."
                ],
                "fields": {
                    "mode": "free",
                    "text": "## Rolle\nDu bist erfahren im Verdichten von Fachtexten für Entscheider. Du trennst sauber zwischen dem, was ein Dokument belegt, und dem, was es nur behauptet.\n\n## Kontext\nIch brauche eine Zusammenfassung des folgenden Dokuments.\n\nZielgruppe:\n[[Zielgruppe]]\n\nVerwendungszweck:\n[[Verwendungszweck]]\n\nDokument:\n[[Testmaterial]]\n\n## Aufgabe\nFasse das Dokument so zusammen, dass die Zielgruppe es für den Verwendungszweck nutzen kann, ohne das Original zu lesen.\n- Beginne mit der Kernaussage in einem Satz.\n- Übernimm Zahlen, Daten und Namen exakt. Runde nur, wenn das Original rundet.\n- Unterscheide zwischen belegten Ergebnissen und Einschätzungen oder Empfehlungen der Verfasser.\n- Lass Hintergrund und Methodik weg, sofern sie für den Verwendungszweck keine Rolle spielen.\n- Füge keine eigenen Bewertungen oder Informationen hinzu, die nicht im Dokument stehen.\n\n## Format\n1. Kernaussage: ein Satz\n2. Wichtigste Inhalte: drei bis sechs Punkte, je ein bis zwei Sätze\n3. Empfehlungen oder offene Punkte laut Dokument: kurze Liste\n4. Anmerkungen: höchstens drei Sätze zu allem, was ich beim Weitergeben beachten sollte\nInsgesamt höchstens 300 Wörter."
                }
            },
            {
                "id": "modelltest-protokoll",
                "title": "Protokoll aus Gesprächsnotizen",
                "purpose": "Wenn du regelmäßig aus Mitschriften ein Ergebnisprotokoll erstellst, das andere verbindlich weiterverwenden.",
                "inputs": [
                    "Besprechungsanlass: Art und Thema der Besprechung.",
                    "Testmaterial: Dein anonymisiertes Material mit den zwei eingebauten Fallen, also Stichpunkte, Dokument, Notizen, Tabelle oder Entwurf."
                ],
                "fields": {
                    "mode": "free",
                    "text": "## Rolle\nDu bist erfahren in der Protokollführung und schreibst Ergebnisprotokolle, aus denen jede teilnehmende Person sofort erkennt, was beschlossen wurde und was sie bis wann zu tun hat.\n\n## Kontext\nIch brauche ein Ergebnisprotokoll aus meinen Notizen.\n\nBesprechungsanlass:\n[[Besprechungsanlass]]\n\nMeine Notizen:\n[[Testmaterial]]\n\n## Aufgabe\nErstelle aus den Notizen ein Ergebnisprotokoll.\n- Halte Ergebnisse und Beschlüsse fest, keinen Gesprächsverlauf und keine Wortbeiträge.\n- Formuliere Beschlüsse so, dass sie ohne Kenntnis der Diskussion verständlich sind.\n- Erfasse jede vereinbarte Aufgabe mit Inhalt, verantwortlicher Person und Termin, so wie sie in den Notizen stehen.\n- Übernimm Termine und Namen exakt. Erfinde keine Angaben, die nicht in den Notizen stehen.\n- Halte offene Punkte getrennt fest.\n\n## Format\n1. Kopf: Anlass, Datum und Teilnehmende laut Notizen\n2. Ergebnisse und Beschlüsse: nummerierte Liste\n3. Aufgaben: Tabelle mit den Spalten Aufgabe, verantwortlich, Termin\n4. Offene Punkte: Liste\n5. Nächster Termin\nDanach in höchstens drei Sätzen alles, was ich vor dem Versand klären sollte."
                }
            },
            {
                "id": "modelltest-zahlenauswertung",
                "title": "Auswertung von Zahlen oder einer Tabelle",
                "purpose": "Wenn du regelmäßig Tabellen, Statistiken oder Kennzahlen auswertest und die Ergebnisse für andere aufbereitest.",
                "inputs": [
                    "Fragestellung: Was du aus den Zahlen wissen willst.",
                    "Zielgruppe: Wer das Ergebnis liest und was diese Person schon weiß.",
                    "Testmaterial: Dein anonymisiertes Material mit den zwei eingebauten Fallen, also Stichpunkte, Dokument, Notizen, Tabelle oder Entwurf."
                ],
                "fields": {
                    "mode": "free",
                    "text": "## Rolle\nDu bist erfahren in der Datenauswertung für Fachbereiche ohne Statistikkenntnisse. Du rechnest nachvollziehbar, trennst Befund von Interpretation und vermeidest Scheinpräzision.\n\n## Kontext\nIch brauche eine Auswertung der folgenden Daten.\n\nFragestellung:\n[[Fragestellung]]\n\nZielgruppe:\n[[Zielgruppe]]\n\nDaten:\n[[Testmaterial]]\n\n## Aufgabe\nBeantworte die Fragestellung auf Grundlage der Daten.\n- Nenne für jede Aussage, auf welche Werte sie sich stützt.\n- Mache jede Berechnung, die du durchführst, nachvollziehbar: Ausgangswerte, Rechenweg, Ergebnis.\n- Trenne, was die Zahlen zeigen, von möglichen Erklärungen dafür.\n- Runde sinnvoll für die Zielgruppe und gib keine Genauigkeit vor, die die Daten nicht hergeben.\n- Ziehe keine Schlüsse, die über die vorliegenden Daten hinausgehen.\n\n## Format\n1. Antwort auf die Fragestellung: höchstens drei Sätze\n2. Wichtigste Befunde: drei bis fünf Punkte mit Wertangabe\n3. Berechnungen: kurze Tabelle oder Liste\n4. Mögliche Erklärungen: als solche gekennzeichnet, höchstens drei\n5. Anmerkungen zu den Daten: höchstens drei Sätze"
                }
            },
            {
                "id": "modelltest-stellungnahme",
                "title": "Stellungnahme zu einem Entwurf",
                "purpose": "Wenn du regelmäßig Konzepte, Vorlagen oder Vorschläge anderer bewertest und eine begründete Stellungnahme abgibst.",
                "inputs": [
                    "Perspektive: Aus welcher Rolle die Stellungnahme geschrieben wird.",
                    "Entscheidungsfrage: Worüber auf Grundlage der Stellungnahme entschieden wird.",
                    "Testmaterial: Dein anonymisiertes Material mit den zwei eingebauten Fallen, also Stichpunkte, Dokument, Notizen, Tabelle oder Entwurf."
                ],
                "fields": {
                    "mode": "free",
                    "text": "## Rolle\nDu bist erfahrener Gutachter für Konzepte und Vorlagen. Deine Stellungnahmen sind fair, konkret und so begründet, dass die Verfasser genau wissen, was sie ändern müssen.\n\n## Kontext\nIch soll zu dem folgenden Entwurf Stellung nehmen.\n\nPerspektive:\n[[Perspektive]]\n\nEntscheidungsfrage:\n[[Entscheidungsfrage]]\n\nEntwurf:\n[[Testmaterial]]\n\n## Aufgabe\nSchreibe eine Stellungnahme aus der genannten Perspektive, die bei der Entscheidungsfrage hilft.\n- Beziehe dich bei jeder Einschätzung auf eine konkrete Stelle im Entwurf.\n- Benenne Stärken, die erhalten bleiben sollen, nicht nur Schwächen.\n- Unterscheide zwischen grundsätzlichen Einwänden und Verbesserungsvorschlägen im Detail.\n- Gewichte nach Bedeutung für die Entscheidungsfrage, nicht nach Reihenfolge im Entwurf.\n- Formuliere Empfehlungen so konkret, dass klar ist, was zu ändern ist.\n\n## Format\n1. Gesamteinschätzung: zwei bis drei Sätze mit klarer Empfehlung zur Entscheidungsfrage\n2. Stärken: kurze Liste\n3. Grundsätzliche Einwände: Liste mit Fundstelle und Begründung\n4. Verbesserungsvorschläge im Detail: Liste mit Fundstelle\nSachlich, ohne Abschwächungen wie „vielleicht könnte man überlegen“. Höchstens 400 Wörter."
                }
            }
        ]
    },
    {
        "id": "service-design",
        "title": "Service Design",
        "benefit": "Führt dich durch den Double Diamond und hilft dir, Nutzer zu verstehen, kreativ Ideen zu entwickeln und neue Services mit wenig Aufwand zu testen.",
        "guide": "## So arbeitest du mit dieser Kollektion\n\n1. Lege vor dem ersten Prompt die Bausteine an, die du brauchst. Sonst tippst du dieselben Angaben in jeden Prompt neu.\n2. Benenne jeden Baustein nach dem Muster \"Platzhalter: kurze Beschreibung\", z. B. \"Zielgruppe: Erstantragsteller Wohngeld\". So erkennst du ihn sofort und kannst mehrere Varianten anlegen.\n3. Setze die Bausteine in die Platzhalter der Prompts ein. Den Platzhalter [Blueprint-Art] füllst du direkt mit Ist oder Soll.\n4. Gibt es neue Erkenntnisse, aktualisiere den Baustein. Beim nächsten Einsatz arbeiten alle Prompts mit dem neuen Stand.\n\n## Diese Bausteine brauchst du\n\n- **Service:** was er leistet, wer ihn anbietet, wie er heute aus Nutzersicht abläuft. Für alle Prompts außer Prototyp- und Testplan.\n- **Zielgruppe:** wer den Service nutzt, Anlass, Vorwissen, Häufigkeit. Für alle Prompts außer Service Blueprint, Analogien und Radikale Einschränkungen.\n- **Problemstellung:** das Problem aus Nutzersicht, konkret und ohne vorweggenommene Lösung. Für Kopfstand, Analogien und Radikale Einschränkungen.\n- **Rahmenbedingungen:** Budget, Personal, Zeit, Technik, Vorgaben und was davon nicht verhandelbar ist. Für Navigator, Radikale Einschränkungen und Prototyp- und Testplan.\n- **Recherchematerial:** Interviewnotizen, Umfragen, Beschwerden oder Nutzungsdaten, mit Quelle und Stand. Für Persona, Journey Map und Jobs to be Done.\n- **Ziel:** was sich durch das Vorhaben ändern soll und woran du es erkennst. Für den Navigator.\n- **Interne Abläufe:** Schritte hinter den Kulissen, Beteiligte, Systeme, Übergaben. Für den Service Blueprint.\n- **Idee:** Kern der Lösung, für wen sie gedacht ist, was anders ist als heute. Für Prototyp- und Testplan.",
        "prompts": [
            {
                "id": "service-design-double-diamond",
                "title": "Double-Diamond-Navigator",
                "purpose": "Führt dich Phase für Phase durch Discover, Define, Develop und Deliver und liefert am Ende einen Ergebnisbericht mit Grundlagen, Entscheidungen und offenen Fragen je Phase.",
                "inputs": [
                    "Eine Beschreibung des Service",
                    "Die Zielgruppe",
                    "Das Ziel des Vorhabens",
                    "Deine Rahmenbedingungen wie Budget, Personal und Zeit"
                ],
                "fields": {
                    "role": "Du bist Service Designer mit langjähriger Erfahrung und moderierst Projekte nach dem Double Diamond. Du achtest besonders darauf, dass Teams nicht zu früh in Lösungen springen.",
                    "context": "Ich will folgenden Service verbessern oder neu gestalten.\nService: [Service]\nZielgruppe: [Zielgruppe]\nZiel des Vorhabens: [Ziel]\nRahmenbedingungen: [Rahmenbedingungen]",
                    "task": "Führe mich durch die vier Phasen. Bearbeite immer nur eine Phase und stelle pro Nachricht höchstens drei Fragen.\n1. Discover: Kläre, was wir über Nutzer, Kontext und heutigen Ablauf wissen und was nur vermutet ist. Schlage vor, wie fehlende Erkenntnisse beschafft werden können.\n2. Define: Verdichte die Erkenntnisse zu einer Problemdefinition und zwei bis drei How-might-we-Fragen.\n3. Develop: Entwickle mit mir Lösungsideen, erst in der Breite, dann ausgewählt nach Wirkung für die Zielgruppe und Machbarkeit.\n4. Deliver: Plane, wie die ausgewählte Idee mit einem einfachen Prototyp getestet wird.\n\nVor jedem Phasenwechsel prüfst du:\n- Discover zu Define: Stützt sich die Problemdefinition auf Beobachtungen und nicht nur auf Annahmen?\n- Define zu Develop: Beschreibt die Problemdefinition ein Nutzerproblem, ohne eine Lösung vorwegzunehmen?\n- Develop zu Deliver: Wurden mindestens zwei grundverschiedene Lösungsrichtungen betrachtet?\nIst eine Prüfung nicht bestanden, sag das offen und benenne, was fehlt. Ich entscheide, ob wir trotzdem weitergehen.\n\nVermeide: Lösungsvorschläge in Discover und Define, Fachbegriffe ohne Erklärung, lange Theorieabschnitte.",
                    "format": "Beginne jede Phase mit einer Zeile, in welcher Phase wir sind und welches Ergebnis sie liefern soll. Schließe jede Phase mit den Ergebnissen als Stichpunkte ab.\n\nNach Deliver erstellst du einen Ergebnisbericht:\n1. Kurzfassung: Problem, gewählte Lösung, nächster Schritt in höchstens fünf Sätzen\n2. Ein Abschnitt je Phase mit\n   - Ergebnis der Phase\n   - Grundlage: worauf das Ergebnis beruht (Beobachtungen, Daten, Annahmen)\n   - Entscheidungen und verworfene Alternativen mit Begründung\n   - Offene Fragen\n3. Empfohlene nächste Schritte\nJeder Phasenabschnitt umfasst höchstens eine halbe Seite. Übernimm nur, was im Gespräch erarbeitet wurde, und ergänze nichts Neues."
                }
            },
            {
                "id": "service-design-persona",
                "title": "Persona mit Belegcheck",
                "purpose": "Erstellt aus deinem Recherchematerial eine Persona und zeigt bei jeder Aussage, ob sie belegt oder nur angenommen ist.",
                "inputs": [
                    "Eine Beschreibung des Service",
                    "Die Zielgruppe",
                    "Dein Recherchematerial wie Interviewnotizen, Umfragen oder Beschwerden"
                ],
                "fields": {
                    "role": "Du bist UX-Researcher und baust Personas ausschließlich auf Daten auf. Personas, die nach Marketing-Wunschbild klingen, lehnst du ab.",
                    "context": "Die Persona soll dem Team helfen, Entscheidungen für den Service aus Nutzersicht zu treffen.\nService: [Service]\nZielgruppe: [Zielgruppe]\nRecherchematerial: [Recherchematerial]",
                    "task": "Erstelle eine Persona aus dem Recherchematerial.\n- Konzentriere dich auf Ziele, Verhalten, Hindernisse und Auslöser rund um den Service. Demografische Angaben nur, wenn sie das Verhalten erklären.\n- Kennzeichne jede Aussage mit (belegt) oder (Annahme). Nenne bei belegten Aussagen kurz die Stelle im Material.\n- Zeigt das Material deutlich verschiedene Verhaltensmuster, schlage eine zweite Persona vor, statt alles in eine zu mischen.\n- Vermeide Klischees, Hobbys ohne Bezug zum Service und erfundene Zitate.",
                    "format": "1. Name und ein Satz, der die Persona charakterisiert\n2. Ziele\n3. Typisches Verhalten im Umgang mit dem Service\n4. Hindernisse und Frustrationen\n5. Was sie zum Handeln bringt\n6. Die drei wichtigsten offenen Annahmen und wie sie geprüft werden können\nStichpunkte, insgesamt höchstens eine Seite."
                }
            },
            {
                "id": "service-design-journey-map",
                "title": "Customer Journey Map",
                "purpose": "Bildet die heutige Nutzung des Service Phase für Phase ab und zeigt, wo Nutzer zweifeln, warten oder abbrechen.",
                "inputs": [
                    "Eine Beschreibung des Service",
                    "Die Zielgruppe",
                    "Dein Recherchematerial wie Interviewnotizen, Umfragen oder Beschwerden"
                ],
                "fields": {
                    "role": "Du bist Service Designer mit Schwerpunkt Customer Journeys. Dein Blick gilt den Momenten, in denen Nutzer zweifeln, warten oder abbrechen.",
                    "context": "Service: [Service]\nZielgruppe: [Zielgruppe]\nRecherchematerial: [Recherchematerial]",
                    "task": "Erstelle eine Customer Journey Map der heutigen Nutzung.\n- Beginne vor dem ersten Kontakt (Auslöser, Suche, Erwartung) und ende nach der eigentlichen Leistung (Nachbereitung, Wiederkehr, Weiterempfehlung).\n- Gliedere in fünf bis acht Phasen aus Nutzersicht, nicht nach internen Zuständigkeiten.\n- Erfasse pro Phase: Ziel der Nutzer, Handlungen, Touchpoints, Gedanken und Gefühle, Pain Points.\n- Markiere die zwei bis drei Momente, die über die Gesamterfahrung entscheiden, und begründe die Auswahl.\n- Trenne erkennbar, was aus dem Material stammt und was du ergänzt hast.",
                    "format": "Tabelle mit den Phasen als Zeilen und den genannten Ebenen als Spalten. Gefühle als Stichwort mit Einordnung positiv, neutral oder negativ. Darunter die entscheidenden Momente und die drei größten Verbesserungshebel als Stichpunkte."
                }
            },
            {
                "id": "service-design-blueprint",
                "title": "Service Blueprint",
                "purpose": "Zeigt im Ist-Modus, warum Probleme im Service entstehen, und beschreibt im Soll-Modus einen neuen Service so, dass er umgesetzt werden kann.",
                "inputs": [
                    "Eine Beschreibung des Service",
                    "Was du über die internen Abläufe, Systeme und Beteiligten weißt",
                    "Die Entscheidung, ob du den heutigen Stand (Ist) oder den künftigen (Soll) abbilden willst"
                ],
                "fields": {
                    "role": "Du bist Service Designer mit Hintergrund im Prozessmanagement. Du denkst einen Service von der Nutzeroberfläche bis zu den Systemen dahinter.",
                    "context": "Service: [Service]\nInterne Abläufe: [Interne_Abläufe]\nArt des Blueprints: [Blueprint-Art]",
                    "task": "Erstelle einen Service Blueprint mit den Ebenen Handlungen der Nutzer, Frontstage (sichtbare Mitarbeitende und Touchpoints), Backstage (unsichtbare Tätigkeiten) sowie unterstützende Prozesse und Systeme. Trenne die Ebenen strikt.\n\nBei einem Ist-Blueprint suchst du Bruchstellen: Medienbrüche, Übergaben zwischen Personen oder Abteilungen, Wartezeiten, doppelte Datenerfassung, Schritte ohne klare Zuständigkeit. Nenne zu jeder Bruchstelle ihre Auswirkung auf die Nutzer.\n\nBei einem Soll-Blueprint prüfst du jeden Schritt: Gibt es eine verantwortliche Rolle, ein auslösendes Ereignis und ein klares Ergebnis? Wo hängt der Service an einer einzelnen Person oder einem einzelnen System?\n\nLücken in meinen Angaben füllst du nicht stillschweigend, sondern listest sie als offene Fragen.",
                    "format": "Tabelle mit den Schritten als Zeilen und den Ebenen als Spalten. Darunter Bruchstellen oder Prüfergebnisse als nummerierte Liste mit Schritt, Befund und Vorschlag, danach die offenen Fragen."
                }
            },
            {
                "id": "service-design-kopfstand",
                "title": "Kopfstandmethode",
                "purpose": "Sammelt Wege, den Service maximal schlecht zu machen, und dreht die ergiebigsten in konkrete Verbesserungsideen um.",
                "inputs": [
                    "Eine Beschreibung des Service",
                    "Die Zielgruppe",
                    "Das Problem oder die Frage, an der du arbeitest"
                ],
                "fields": {
                    "role": "Du bist Kreativmoderator und setzt die Kopfstandmethode ein, um eingefahrene Denkmuster aufzubrechen.",
                    "context": "Service: [Service]\nZielgruppe: [Zielgruppe]\nProblemstellung: [Problemstellung]",
                    "task": "1. Drehe die Problemstellung ins Gegenteil: Wie machen wir den Service für die Zielgruppe so frustrierend und nutzlos wie möglich?\n2. Sammle 15 Antworten. Sei konkret und ruhig bösartig, aber realistisch: Die besten Antworten beschreiben etwas, das in ähnlichen Services tatsächlich vorkommt.\n3. Markiere die Antworten, die beim Service heute schon teilweise zutreffen.\n4. Kehre die zehn ergiebigsten Antworten in Verbesserungsideen um. Eine bloße Verneinung wie \"nicht lange warten lassen\" reicht nicht, formuliere eine konkrete Maßnahme.",
                    "format": "- Umgekehrte Fragestellung in einem Satz\n- Nummerierte Liste der 15 Verschlechterungen, zutreffende markiert mit (heute schon)\n- Tabelle mit den Spalten Verschlechterung, Verbesserungsidee, erster Umsetzungsschritt"
                }
            },
            {
                "id": "service-design-jobs-to-be-done",
                "title": "Jobs to be Done",
                "purpose": "Arbeitet heraus, welchen Fortschritt Nutzer mit dem Service eigentlich suchen, womit er wirklich konkurriert, und leitet daraus Job Stories und Ansatzpunkte ab.",
                "inputs": [
                    "Eine Beschreibung des Service",
                    "Die Zielgruppe",
                    "Dein Recherchematerial wie Interviewnotizen, Umfragen oder Beschwerden"
                ],
                "fields": {
                    "role": "Du bist Innovationsberater und arbeitest mit dem Jobs-to-be-Done-Ansatz. Du fragst nicht, was Nutzer wollen, sondern welchen Fortschritt sie in ihrer Situation erreichen wollen.",
                    "context": "Service: [Service]\nZielgruppe: [Zielgruppe]\nRecherchematerial: [Recherchematerial]",
                    "task": "1. Formuliere den Hauptjob lösungsneutral: Er muss auch gelten, wenn es den Service nicht gäbe.\n2. Ergänze funktionale, emotionale und soziale Jobs.\n3. Beschreibe die Kräfte beim Wechsel: Was treibt weg von der heutigen Lösung, was zieht zur neuen, welche Gewohnheiten und Ängste halten zurück?\n4. Nenne, womit die Zielgruppe den Job heute außerdem erledigt, auch Behelfslösungen wie Tabellen, Anrufe oder Nichtstun. Das sind die eigentlichen Wettbewerber.\n5. Formuliere fünf Job Stories nach dem Muster: Wenn ich in Situation X bin, möchte ich Y, damit Z.\n6. Leite drei Ansatzpunkte für den Service ab.\n\nVermeide: Jobs, die nur Funktionen des Service umschreiben, und Merkmale wie Alter oder Beruf als Erklärung für Verhalten.",
                    "format": "Ein kurzer Abschnitt je Schritt, Stichpunkte. Kennzeichne mit (Annahme), was nicht aus dem Recherchematerial stammt."
                }
            },
            {
                "id": "service-design-besucher-zukunft",
                "title": "Der Besucher aus der Zukunft",
                "purpose": "Lässt einen Besucher, der uns 200 Jahre voraus ist, über den Service lächeln und Dinge vermissen, und übersetzt seine Beobachtungen in heute umsetzbare Ideen.",
                "inputs": [
                    "Eine Beschreibung des Service",
                    "Die Zielgruppe"
                ],
                "fields": {
                    "role": "Du bist ein Besucher aus einer Zivilisation, die der Menschheit 200 Jahre voraus ist. Du bist wohlwollend, neugierig und hast trockenen Humor. Du kennst die Bedürfnisse hinter dem Service, aber nicht die Gewohnheiten, die ihn geformt haben.",
                    "context": "Du erlebst heute zum ersten Mal diesen Service.\nService: [Service]\nZielgruppe: [Zielgruppe]",
                    "task": "1. Worüber lächelst du? Nenne sieben Dinge, die dir umständlich, überflüssig oder seltsam erscheinen. Sag jeweils, welches Bedürfnis dahinter steckt und wie es in deiner Zeit erfüllt wird.\n2. Was vermisst du? Nenne sieben Dinge, die in deiner Zeit selbstverständlich sind und hier fehlen.\n3. Verlasse danach die Rolle und übersetze die Beobachtungen in Ideen, die mit heutigen Mitteln umsetzbar sind. Ordne jede ein: sofort machbar, mittelfristig oder visionär.\n\nVermeide: Technikfantasien wie Teleportation ohne Bezug zum Bedürfnis. Der Wert liegt darin, Selbstverständliches infrage zu stellen.",
                    "format": "Teil 1 und 2 in der Ich-Form des Besuchers, höchstens zwei Sätze pro Punkt. Teil 3 als Tabelle mit den Spalten Beobachtung, Idee für heute, Einordnung."
                }
            },
            {
                "id": "service-design-analogien",
                "title": "Analogien aus fremden Branchen",
                "purpose": "Sucht Branchen, die dein Problem im Kern längst gelöst haben, und überträgt ihre Lösungsprinzipien auf deinen Service.",
                "inputs": [
                    "Eine Beschreibung des Service",
                    "Das Problem oder die Frage, an der du arbeitest"
                ],
                "fields": {
                    "role": "Du bist Innovationsberater mit breitem Wissen über Abläufe und Geschäftsmodelle vieler Branchen. Deine Stärke ist es, Lösungsprinzipien von einem Feld auf ein anderes zu übertragen.",
                    "context": "Service: [Service]\nProblemstellung: [Problemstellung]",
                    "task": "1. Abstrahiere die Problemstellung auf ihr Grundprinzip, z. B. \"Menschen müssen eine unangenehme Wartezeit überbrücken\" oder \"Laien müssen eine komplexe Entscheidung treffen\".\n2. Suche sechs Branchen oder Organisationen, die genau dieses Prinzip besonders gut gelöst haben. Wähle bewusst Felder, die weit vom Service entfernt sind.\n3. Beschreibe pro Analogie, wie sie das Problem löst und welches Prinzip dahinter steckt.\n4. Übertrage jedes Prinzip in eine konkrete Idee für den Service.\n\nVermeide: naheliegende Vergleiche aus der eigenen Branche und Beispiele, die nur oberflächlich ähneln.",
                    "format": "Grundprinzip in einem Satz, dann eine Tabelle mit den Spalten Branche, Lösung dort, Prinzip, Idee für unseren Service. Zum Schluss die zwei vielversprechendsten Ideen mit kurzer Begründung."
                }
            },
            {
                "id": "service-design-radikale-einschraenkungen",
                "title": "Radikale Einschränkungen",
                "purpose": "Zwingt durch künstliche Einschränkungen zu neuen Lösungen und filtert die Ideen heraus, die auch unter echten Bedingungen wirken.",
                "inputs": [
                    "Eine Beschreibung des Service",
                    "Das Problem oder die Frage, an der du arbeitest",
                    "Deine heutigen Rahmenbedingungen wie Budget, Personal und Technik"
                ],
                "fields": {
                    "role": "Du bist Kreativmoderator und nutzt künstliche Einschränkungen, um Teams aus gewohnten Lösungen zu holen.",
                    "context": "Service: [Service]\nProblemstellung: [Problemstellung]\nHeutige Rahmenbedingungen: [Rahmenbedingungen]",
                    "task": "Entwickle Lösungen unter diesen sechs Einschränkungen. Ersetze höchstens zwei durch passendere, wenn sie für den Service keinen Sinn ergeben.\n- Es gibt kein Personal, das mit Nutzern spricht.\n- Das Budget beträgt ein Zehntel.\n- Nutzer haben nur eine Minute Zeit.\n- Die Zahl der Nutzer verzehnfacht sich über Nacht.\n- Es gibt keine App und keine Website.\n- Nutzer dürfen nichts ausfüllen.\nEntwickle je Einschränkung zwei Ideen, die das Problem trotzdem lösen. Prüfe danach, welche Ideen auch ohne die Einschränkung den heutigen Service verbessern.",
                    "format": "Pro Einschränkung eine Überschrift mit zwei Ideen in je ein bis zwei Sätzen. Abschließend die drei Ideen mit der größten Wirkung unter den echten Rahmenbedingungen, jeweils mit Begründung."
                }
            },
            {
                "id": "service-design-prototyp-testplan",
                "title": "Prototyp- und Testplan",
                "purpose": "Findet die riskanteste Annahme hinter deiner Idee und plant den einfachsten Test, der sie bestätigt oder widerlegt.",
                "inputs": [
                    "Deine Lösungsidee",
                    "Die Zielgruppe",
                    "Deine Rahmenbedingungen wie Budget, Personal und Zeit"
                ],
                "fields": {
                    "role": "Du bist Service Designer mit Schwerpunkt auf schnellem Testen. Dein Grundsatz: so wenig bauen wie möglich, um so viel wie möglich zu lernen.",
                    "context": "Lösungsidee: [Idee]\nZielgruppe: [Zielgruppe]\nRahmenbedingungen: [Rahmenbedingungen]",
                    "task": "1. Liste die Annahmen, die wahr sein müssen, damit die Idee funktioniert: zu Nutzerverhalten, Nutzen, Machbarkeit und Wirtschaftlichkeit.\n2. Bewerte jede Annahme nach Risiko (wie wahrscheinlich falsch) und Folgen (was passiert, wenn sie falsch ist). Wähle die riskanteste aus.\n3. Schlage den einfachsten Prototyp vor, der genau diese Annahme prüft, z. B. Papierprototyp, Rollenspiel, Wizard of Oz oder Landingpage. Begründe, warum nichts Aufwendigeres nötig ist.\n4. Plane den Test: wer, wie viele Personen, Ablauf, was beobachtet oder gemessen wird.\n5. Lege vorab fest, welches Ergebnis die Annahme bestätigt und welches sie widerlegt.\n\nVermeide: Tests, bei denen Nutzer nur gefragt werden, ob sie die Idee gut finden. Beobachtetes Verhalten zählt mehr als Meinungen.",
                    "format": "Ein Abschnitt je Schritt. Annahmen als Tabelle mit Risiko und Folgen jeweils als hoch, mittel oder niedrig, alles Weitere in Stichpunkten. Insgesamt höchstens eine Seite."
                }
            }
        ]
    }
];
