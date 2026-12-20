# DokuFolie Studio

Das Publikumsfenster erhält die angezeigte Folie mit Nummer, Gesamtzahl und Gestaltung. Referenten bleiben im eigenen Browserprofil. Ein vollständiges lokales JSON-Backup enthält private Notizen. Markdown mit komplexen Elementen vor visuellen Änderungen separat sichern.

## Bedienung

„Publikumsfenster“ gibt die aktuelle Folie frei. Weitere Klicks öffnen zusätzliche Fenster. Neben dem Auslöser stehen der Freigabestatus und die Anzahl verbundener Fenster. „Freigabe beenden“ leert alle zugehörigen Publikumsfenster. Änderungen bleiben dort auch nach einer erneuten Freigabe unsichtbar. Öffne für eine neue Freigabe ein neues Publikumsfenster. Im Vollbild beenden „Beenden“ und Escape ebenfalls die Freigabe.

Bei engen Fenstern stehen die Vorschaukarten untereinander. Für lange Texte lässt sich in der Referentenansicht die Seite und in der Projektion die Folie verschieben.

Die Referentenansicht liest Notizen aus dem lokalen Profil. Für die spätere Bearbeitung vor dem Teilen eine vollständige private Sicherung herunterladen. Nur „Nachrichtenkanal offen“ bestätigt eine aufgebaute Direktverbindung. Für ein neues Angebot zuerst die alte Verbindung beenden. Im lokalen Chromium-Test werden die Daten manuell ohne externen STUN-Server ausgetauscht. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Neues Dokument öffnet ein eigenes Dokument. Die Folienauswahl nennt die Nummer der Folie und meldet den gewählten Zustand.

Die Gliederung setzt den Cursor im aktiven Editor an den gewählten Abschnitt. Die Prüfung umfasst gleichlautende Überschriften und lange Texte. Die Beschriftung der Vortragsuhr gibt die nächste Aktion an.

A4-Druck verwendet nur den aktiven Dokumentinhalt oder die aktuelle Folie. Der Freigabelink enthält Dokumente und Folien ohne lokale Historie und Notizen. Bei bestätigter Übernahme bleiben frühere private Inhalte lokal gesichert.

Der Folieneditor verbindet unabhängige Änderungen und zeigt bei Konflikten Fassungen zur Auswahl. Auf kleinen Bildschirmen können Vorschauen in die Höhe wachsen. Die Löschbestätigung nennt die Foliennummer. Fett und Kursiv sind beschriftet.

## Browser testen

Wähle oben **Browser testen**. Der Test prüft die Speicherung, die lokale Nachrichtenübertragung und die Komprimierung für Freigabelinks. Er erkennt die Fensterfunktionen für die Präsentation. Ob dein Browser das Publikumsfenster zulässt, zeigt erst der Aufruf in der Präsentation.

Der WebRTC-Test verbindet zwei Endpunkte im selben Browser. Prüfe die Verbindung mit anderen Geräten und Netzwerken vor der gemeinsamen Sitzung separat.

**Bestanden** bedeutet, dass ein kurzer Funktionstest gelungen ist. **Erkannt** bedeutet, dass der Browser die Funktion meldet. Bei Einschränkungen findest du neben dem Ergebnis einen Hinweis. Nach einer Änderung der Einstellungen kannst du **Erneut testen** wählen. Die Speicherprobe nutzt eine eigene temporäre Datenbank.

Mit Node.js und Playwright lässt sich der Dialog in Chromium und WebKit über `node tests/browser-check.cjs` prüfen.

## Lokal öffnen

Die Datei `index.html` herunterladen und direkt in einem aktuellen Browser öffnen. Für den Start wird kein Server benötigt. Die Browserdaten hängen vom Profil und vom Speicherort ab. Dateistart und Website können getrennte Bestände haben. Vor einem Browserwechsel wichtige Daten separat sichern.

## Zusammenarbeit

Lokale Tabs und WebRTC sind getrennte Übertragungswege. Für WebRTC werden Verbindungsdaten manuell mit der Gegenstelle ausgetauscht. Je nach Netz sind ICE-Dienste erforderlich. Inhalte von Freigabelinks und Verbindungsdaten nur an die vorgesehenen Personen weitergeben. Das gemeinsame Website-Hosting bietet keine Isolation nach Unterverzeichnis.

## WebMCP nutzen

Wähle oben **WebMCP**. Dort siehst du, ob dein Browser die Werkzeuge dieser App registriert hat. WebMCP ist eine experimentelle Schnittstelle für KI-Assistenten. Die App funktioniert auch ohne sie.

1. Öffne diese Seite in einem Browser mit WebMCP und nutze einen kompatiblen Assistenten für den aktuellen Tab.
2. Wähle **Beispiel kopieren**, schließe die Hilfe und füge den Text beim Assistenten ein. Je nach Anbieter können Anfragen und Ergebnisse verarbeitet werden.
3. Falls **Hier testen** angezeigt wird, kannst du die Leseabfrage direkt im Browser ohne KI-Assistenten ausführen. Die Schaltfläche ruft nur das registrierte Werkzeug dieser Seite auf.

- **Dokumente und Folien zählen** (`get_document_stats`) – „Wie viele Dokumente und wie viele Folien habe ich hier?“ Die Abfrage liefert zwei Zahlen. Texte und private Notizen sind nicht enthalten.

[WebMCP in Chrome testen](https://developer.chrome.com/docs/ai/webmcp?hl=de#local_webmcp) · [WebMCP-Spezifikation](https://webmachinelearning.github.io/webmcp/)

Mit Node.js und Playwright prüft `node tests/webmcp-help.cjs` die Hilfe in Chromium und WebKit. Der Test simuliert die WebMCP-Schnittstellen und die Zwischenablage.

## Prüfung und Lizenz

Siehe [lokale Tests](docs/TESTS.md) und [Lizenz](LICENSE).

## Nach einem Tab-Absturz

Öffne dieselbe Seite im selben Browserprofil. Bei einer lokalen HTML-Datei verwende den bisherigen Speicherort. Wenn beim Absturz ein Speichervorgang ausstand, prüft die App die letzte Zwischenkopie. Passt sie zum gespeicherten Ausgangsstand, übernimmt die App die Änderung automatisch.

Sind inzwischen andere Änderungen gespeichert, bleibt der aktuelle Stand erhalten. Klicke **Zwischenstand als JSON sichern** und vergleiche die Datei mit dem aktuellen Inhalt, bevor du etwas verwirfst. **Hinweis schließen** blendet die Meldung vorübergehend aus. **Zwischenstand verwerfen** löscht die betreffende Kopie erst nach Bestätigung.

Diese Hilfe gilt für Änderungen, die in den Speichervorgang gelangt sind. Offene Dialogentwürfe können verloren gehen. Die Zwischenkopie liegt vorübergehend im lokalen Browserspeicher. Ist dieser voll oder gesperrt, beachte die Warnung. Ohne Web Locks kann nach einem Absturz eine Wartezeit von 30 Sekunden mit erneutem Öffnen nötig sein. Sichere wichtige Daten zusätzlich als Datei. Das Löschen der Browserdaten kann auch die Zwischenkopie entfernen.

## Quellen und Lizenzen

Über **Quellen & Lizenzen** findest du die Lizenztexte auch in der heruntergeladenen HTML-Datei. Das [Quellenverzeichnis](docs/QUELLEN.md) trennt eingebettete Bestandteile, Referenzen, Dienste und Prüfwerkzeuge. Die [Testanleitung](docs/TESTS.md) erklärt die Prüfungen zur Wiederherstellung und zur Offline-Ansicht.
