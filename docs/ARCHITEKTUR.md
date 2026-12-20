# Technische Architektur – Dokumenten- & Präsentations-Studio

## 1. Komponenten innerhalb von index.html
- **Persistenz:** `IndexedDB` (`document-slide-studio-db`) + `localStorage`-Fallback.
- **Markdown/HTML-Bridge:** Deterministische Konvertierung zwischen strukturiertem Markdown (`#`, `##`, `###`, `**`, `*`, Listen, Zitate, `---`) und semantischem HTML im `contenteditable`-Editor.
- **Textanalyse (Amstad):** Silbenzählung über deutsche Vokalcluster, Satzsegmentierung und Berechnung des Flesch-Index (`180 - ASL - 58.5 * ASW`).
- **Presenter-Synchronisation:** Beim Öffnen mit `?presenter=1` schaltet die App in die dedizierte Referentenansicht und tauscht Folienindex sowie Deck-Updates verzögerungsfrei über `BroadcastChannel('document-slide-studio-sync')` aus.
- **P2P & Snapshot:** Natives `RTCPeerConnection`/`RTCDataChannel` mit konfigurierbarem STUN/TURN, `CompressionStream('gzip')` für URL-Hash-Links und UUID-Merge für JSON-Dateien.

## Unterbrechung während des Speicherns

Noch vor der asynchronen Übergabe speichert `pendingEdit` die letzte angenommene Änderung samt Ausgangsstand in einem eigenen Eintrag von `localStorage`. Jeder Tab verwendet eine zufällige Kennung unter `document-slide-studio:pending:v1:`. Eine neuere Änderung ersetzt in demselben Tab die vorherige. Nach erfolgreicher Übergabe wird nur die zugehörige Zwischenkopie entfernt. Eine gesperrte oder volle Ablage führt zu einem sichtbaren Hinweis. Die Kopie ist wie die regulären Anwendungsdaten im vertrauenswürdigen Browserprofil lesbar.

Beim Start berücksichtigt die App nur verwaiste Einträge. Sie prüft den Besitz per Web Lock oder verwendet ohne diese API einen Zeitabstand von 30 Sekunden. Bereits vorhandene identische Daten brauchen keine erneute Übernahme. Für die automatische Wiederherstellung müssen geladener Stand, Ausgangsstand und aktuelle Daten innerhalb der IndexedDB-Schreibtransaktion übereinstimmen. Sonst bleibt der gespeicherte Stand bestehen und die Zwischenkopie kann als JSON gesichert werden. Die App verspricht keine Wiederherstellung vor dem Auslösen der Speicherlogik, bei Speichermangel oder nach Löschen der Website-Daten.
