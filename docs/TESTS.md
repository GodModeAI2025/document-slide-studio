# Test- & Verifikationsplan – Dokumenten- & Präsentations-Studio

| ID | Prüfbereich | Vorgehen | Erwartetes Ergebnis | Status |
|---|---|---|---|---|
| T1 | Dokument-Editor | Formatierungen anwenden, zwischen WYSIWYG und Markdown umschalten | Inhalte bleiben erhalten; Gliederung und Lesbarkeitswerte aktualisieren sich live | Manueller Prüffall |
| T2 | Lesbarkeitsanalyse | Text eingeben und Kennzahlen prüfen | Wörter, Lesezeit und Flesch-Index Deutsch werden plausibel berechnet | Manueller Prüffall |
| T3 | Folien-Editor & Vollbild | Folien hinzufügen, Layout/Theme wechseln, Vollbild starten | Folien rendern korrekt; Pfeiltasten navigieren flüssig | Manueller Prüffall |
| T4 | Referentenansicht | „Referentenansicht öffnen“ klicken und im Haupttab Folien wechseln | Zweiter Tab folgt live, zeigt nächste Folie, Notizen und Timer | Manueller Prüffall |
| T5 | Export & Kollaboration | HTML/MD/JSON exportieren, URL-Hash-Link generieren, JSON-Merge ausführen | Downloads funktionieren; Snapshot-Link stellt Zustand wieder her | Manueller Prüffall |
| T6 | Syntax & Zero-CDN | Script-Block per `new Function` prüfen; HTML auf externe CDNs prüfen | 0 Syntaxfehler, 0 externe Ressourcen | Manueller Prüffall |

## Publikumsfenster ohne Notizen ergänzen

Das Publikumsfenster erhält Folien und aktuellen Index. Referenten bleiben im eigenen Browserprofil. Ein vollständiges lokales JSON-Backup enthält private Notizen. Markdown mit komplexen Elementen vor visuellen Änderungen separat sichern.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Speicherfehler in DokuFolie sichtbar machen

Die Anwendung meldet fehlgeschlagene Schreibvorgänge und weist vor dem Verlassen auf ungesicherte Änderungen hin. Ein Testdouble simuliert die gleichzeitige Verweigerung von IndexedDB und localStorage.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Lokale Notizversionen zwischen Editoren erhalten

Die WebMCP-Registrierung beschreibt Eingabe und Ausgabe. Testdoubles prüfen beide API-Profile, Vorrang bei gleichzeitiger Verfügbarkeit und Betrieb ohne Schnittstelle. Löschmarken verhindern das Wiederauftauchen beim Abgleich mit einem älteren Stand. Lokale Sprechernotizen werden mit ihrem Verlauf gesichert. Publikum und Peers erhalten keine Notizen oder Versionen.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Private Dokumentfassungen erhalten und Direktverbindung erklären

Wähle die öffentliche Präsentation für das Publikum. Die Referentenansicht liest Notizen aus dem lokalen Profil. Für die spätere Bearbeitung vor dem Teilen eine vollständige private Sicherung herunterladen. Nur „Nachrichtenkanal offen“ bestätigt eine aufgebaute Direktverbindung. Für ein neues Angebot zuerst die alte Verbindung beenden. Im lokalen Chromium-Test werden die Daten manuell ohne externen STUN-Server ausgetauscht. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Dokumentanlage und Foliennavigation beschriften

Neues Dokument öffnet ein eigenes Dokument. Die Folienauswahl nennt die Nummer der Folie und meldet den gewählten Zustand.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Abschnitte in beiden Bearbeitungsmodi anspringen

Die Gliederung setzt den Cursor im aktiven Editor an den gewählten Abschnitt. Die Prüfung umfasst gleichlautende Überschriften und lange Texte. Die Beschriftung der Vortragsuhr gibt die nächste Aktion an.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Druck auf aktuelle Inhalte begrenzen und Linkübernahmen speichern

A4-Druck verwendet nur den aktiven Dokumentinhalt oder die aktuelle Folie. Der Freigabelink enthält Dokumente und Folien ohne lokale Historie und Notizen. Bei bestätigter Übernahme bleiben frühere private Inhalte lokal gesichert.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Gleichzeitige Folienänderungen und lesbare Vorschauen erhalten

Der Folieneditor verbindet unabhängige Änderungen und zeigt bei Konflikten Fassungen zur Auswahl. Auf kleinen Bildschirmen können Vorschauen in die Höhe wachsen. Die Löschbestätigung nennt die Foliennummer. Fett und Kursiv sind beschriftet.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Gleich datierte Dokumentfassungen unterscheidbar machen

Die Positionsnummer verbindet Zusammenfassung und Übernahmeknopf. Der Test öffnet drei gleich datierte Varianten, schließt die Vorschau ohne Änderung und übernimmt die mittlere Fassung. Die lokale Historie bleibt im Druck ausgeblendet.

## Folienlayouts in Konflikten auf Deutsch benennen

Auswahl und Vorschau verwenden die Beschriftung der Layoutliste. In den Projektdaten bleiben die internen Werte erhalten. Die Tests lösen echte Konflikte in beide Richtungen auf.

## Lokale Folien und Publikumsfenster ohne Kanalzustellung abgleichen

Die Probe öffnet eine zweite Bearbeitung, ein echtes Publikumsfenster sowie die Referentenansicht. Sie prüft Schließen, Neuöffnen, Vor und Zurück, den parallelen Entwurf, Export und die Trennung der Notizen von der Projektion. Das geöffnete Publikumsfenster erhält über einen eigenen Port nur den freigegebenen Folieninhalt. Beide Browser öffnen die App direkt als Datei und an einem vollständig lokal abgefangenen gemeinsamen HTTPS-Ursprung.

## Freigegebene Folie auch ohne Seitenwechsel aktualisieren

Die Freigabe folgt der Folienkennung. Änderungen an Titel, Inhalt und Layout werden nach erfolgreichem Speichern auch bei unverändertem Index projiziert. Der Test öffnet echte Publikum- und Referentenfenster, prüft die Felder jeder Nachricht am Port, kontrolliert die Trennung von privaten Notizen und wechselt die Folie während einer Eingabe. Beenden und Escape entfernen die Projektion und stoppen weitere Übertragungen. Beide Browser öffnen die App direkt als Datei und an einem vollständig lokal abgefangenen gemeinsamen HTTPS-Ursprung.

## Dokumentvorschau nach dem Laden geöffnet lassen

Eine bereits geladene Fassung zählt beim ersten Speicherabgleich nicht erneut als Änderung. Unveränderte Versionsvorschauen bleiben auch bei Änderungen an Vortragsnotizen geöffnet. Der Browsertest prüft Tastaturfokus, Vorschau, Bearbeitung im zweiten Fenster und anschließende Übernahme der ausgewählten Fassung.

## Freigabe direkt im Folieneditor beenden

Der Test öffnet echte Publikumsfenster, beendet die Übertragung mit Touch und Tastatur und prüft bei 320 und 390 Pixeln die Rückkehr zum Auslöser. Die Fensterzahl sinkt beim Schließen eines von zwei Fenstern. Ein fokussiertes Notizfeld bleibt dabei unberührt. Nach dem Stopp sind alle Projektionen leer. Auch die nächste gespeicherte Änderung und eine neue Freigabe erreichen kein altes Fenster. Getestet werden außerdem ein Stopp vor dem Verbindungsaufbau und ein blockiertes Fenster. Für den Popup-Blocker gibt ein Testdouble einmalig kein Fenster zurück. Die Vollbildwege über „Beenden“ und Escape werden separat geprüft.

## Vorschau und Steuerung im Referentenfenster

Die Prüfung öffnet Referentenansicht und Publikumsfenster. Sie wechselt bei 320, 390, 768, 820, 1024, 1250 und 1366 Pixeln durch alle fünf Beispielfolien und zurück. Sie vergleicht die Projektion mit der aktuellen Folie, misst die Textgrenzen in beiden Vorschaukarten und bedient Start, Pause und Zurücksetzen des Timers. Bei einem sehr langen Text müssen die letzte Zeile und die Foliennummer erreichbar bleiben. Sprechernotizen erscheinen ausschließlich in der Referentenansicht und im Editor.

## Wiederherstellung prüfen

Mit Node.js, Playwright und Chromium in einem frischen, isolierten Browserprofil ausführen. `CHROMIUM_PATH` kann auf eine lokale Chrome-Anwendung zeigen. Der Test lädt die echte HTML-Datei über einen abgefangenen Testursprung, betätigt die Bedienelemente, beendet den Renderer über `Page.crash` und öffnet die App in demselben Profil erneut.

```sh
node tests/session-crash.cjs
node tests/session-crash.cjs --webkit
node tests/session-crash.cjs --fallback
node tests/session-crash.cjs --conflict
node tests/session-crash.cjs --conflict --webkit
node tests/conflict.cjs chromium
node tests/conflict.cjs webkit
```

Geprüft wird die Wiederherstellung für den bearbeiteten Folientitel. In WebKit wird der Tab geschlossen. Mit der Option `--pages` wird die veröffentlichte Seite abgerufen und mit der lokalen Datei verglichen. `--fallback` simuliert vollen Zwischenspeicher und kontrolliert den Warnhinweis sowie die normale Speicherung. Anschließend wird die Web-Locks-API im Test deaktiviert. Die Prüfung kontrolliert die Wartefrist und versetzt die Zeit ausschließlich für den Wiederanlauf um 31 Sekunden. Im Konflikttest ist der schnelle Nachrichtenaustausch über BroadcastChannel testweise abgeschaltet. Tab A bricht während der Speicherung ab. Tab B speichert einen abweichenden Stand. Beim nächsten Start prüft der Test die aktive Fassung, den separaten JSON-Download der anderen Fassung, Abbruch und Bestätigung beim Verwerfen der Zwischenkopie. Ein zweiter Lauf hält die Datenbank bis zum Absturz in einem neutralen Tab besetzt. So prüft er auch das Zeitfenster vor Abschluss der normalen Speicherung. Der Zusatztest hält einen konkurrierenden Stand fest und kontrolliert den separaten Download der unterbrochenen Fassung sowie die Löschabfrage. In WebKit wird für diesen Zusatztest der Tab geschlossen.

## Quellen und Lizenztexte prüfen

Die beiden folgenden Läufe öffnen die Offline-Ansicht mit Touch beziehungsweise Tastatur, vergleichen die aufgeklappten Texte mit den Projektdateien und prüfen Escape, Fokusrückkehr und Linkziel. Das externe Ziel wird lokal abgefangen. Mit `--pages` als letztem Argument prüft der Test die öffentliche Seite und vergleicht die HTML-Datei byteweise.

```sh
node tests/licenses.cjs chromium
node tests/licenses.cjs webkit
```
