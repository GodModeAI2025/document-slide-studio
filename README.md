# Dokumenten-, Schreib- & Präsentations-Studio (document-slide-studio)

Ein zweigleisiges, vollständig lokal im Browser lauffähiges Schreib- und Präsentations-Studio: Rich-Text-/Markdown-Dokumenteneditor mit deutscher Lesbarkeitsanalyse, Gliederungs-Sidebar und A4-Drucklayout sowie ein Folien-Editor mit synchronisierter Referentenansicht (Presenter View) über `BroadcastChannel`.

## In einer Minute ausprobieren

1. Öffnen Sie `index.html` direkt per Doppelklick im Browser.
2. Im **Dokument-Editor** bearbeiten Sie das vorinstallierte Beispiel-Dokument (*KI-Einführung im Mittelstand – Leitfaden 2026*) wahlweise visuell (WYSIWYG) oder als Markdown, beobachten die Live-Lesbarkeitsanalyse (Flesch-Index Deutsch) und springen über die Gliederung zu Abschnitten.
3. Im **Präsentations-Modus** gestalten Sie Folien mit Layouts, Themes und Sprechernotizen, starten den Vollbild-Vortrag oder öffnen die **Referentenansicht** im zweiten Tab mit automatischer Live-Synchronisation und Vortrags-Timer.

## Funktionsumfang

- **Dokument-Editor:** Formatierungsleiste (Überschriften H1–H3, Fett, Kursiv, Listen, Zitate, Trennlinien), nahtloser **WYSIWYG ↔ Markdown-Umschalter**, automatische Gliederungs-Sidebar, Mehr-Dokumente-Verwaltung und druckfertiges A4-Layout (`@media print`).
- **Deutsche Lesbarkeits- & Stilprüfung:** Live-Berechnung von Wortzahl, Zeichen, Absätzen, Lesezeit, durchschnittlicher Satzlänge und deutschem Flesch-Lesbarkeitsindex (Amstad-Formel).
- **Präsentations-Studio:** Foliendeck-Editor mit 4 Layouts (*Titel*, *Inhalt*, *Zwei Spalten*, *Zitat*), 3 Design-Themes, Sprechernotizen, Vollbild-Präsentation (Tastatursteuerung) und **Referentenansicht (Presenter View)** im zweiten Browser-Tab inkl. Vorschau auf die nächste Folie und Vortrags-Stoppuhr.
- **Export & Import:** Standalone-HTML-Export, Markdown (`.md`), JSON-Backup, JSON-Merge und Browser-PDF-Druck.
- **4-Schichten-Kollaboration:** `BroadcastChannel` (inkl. Referenten-Sync), natives WebRTC DataChannel P2P (SDP Copy/Paste + STUN/TURN), URL-Hash-Gzip-Snapshot (`CompressionStream`) und zerstörungsfreier JSON-Merge.

## Abgedeckte Top-100-Business-Kategorien

- **Office & Dokumente (#1, #2, #5, #6, #7):** Textverarbeitung, kollaborative Dokumente, Präsentations-Editoren, Web-Decks mit Referentenansicht sowie Stil- und Lesbarkeitsprüfung.

## Datenschutz & Lizenz

- **100 % Local-First:** Persistenz in `IndexedDB` (mit `localStorage`-Fallback), keine CDNs, kein Tracking, `<meta name="referrer" content="no-referrer">`.
- **Lizenz:** MIT-Lizenz (siehe `LICENSE`).
