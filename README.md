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

WebMCP wird abhängig von der Browserunterstützung registriert. Die Offline-Funktionen arbeiten auch ohne diese Schnittstelle.

## Prüfung und Lizenz

Siehe [lokale Tests](docs/TESTS.md) und [Lizenz](LICENSE).
