# Umsetzungsplan (Plan) – Dokumenten- & Präsentations-Studio

1. **Basis-Layout & Design System:** Topbar mit Dual-Mode-Umschalter (*Dokument-Editor* / *Präsentation*), Status-Pills, native `<dialog>`-Modals und A4-Print-CSS.
2. **Persistenz & Beispieldaten:** `IndexedDB` + `localStorage`-Fallback, realistisches deutsches Strategiedokument sowie 5-Folien-Deck inkl. Sprechernotizen.
3. **Dokument-Editor & Markdown-Engine:** Eigener leichtgewichtiger Markdown-zu-HTML- und HTML-zu-Markdown-Konverter, Formatierungsleiste, Outline-Generator und deutsche Flesch-Lesbarkeitsanalyse.
4. **Präsentations-Studio & Referentenansicht:** Folien-Editor mit Live-Bühne, Theme-Engine, Vollbild-Steuerung und synchronisierter Presenter-View über `BroadcastChannel` inkl. Vortrags-Timer.
5. **Export & 4-Schichten-Kollaboration:** HTML/MD/JSON-Export, WebRTC P2P Copy/Paste-SDP, URL-Hash-Gzip-Snapshot und JSON-Merge.
