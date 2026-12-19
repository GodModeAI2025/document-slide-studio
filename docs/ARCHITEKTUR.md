# Technische Architektur – Dokumenten- & Präsentations-Studio

## 1. Komponenten innerhalb von index.html
- **Persistenz:** `IndexedDB` (`document-slide-studio-db`) + `localStorage`-Fallback.
- **Markdown/HTML-Bridge:** Deterministische Konvertierung zwischen strukturiertem Markdown (`#`, `##`, `###`, `**`, `*`, Listen, Zitate, `---`) und semantischem HTML im `contenteditable`-Editor.
- **Textanalyse (Amstad):** Silbenzählung über deutsche Vokalcluster, Satzsegmentierung und Berechnung des Flesch-Index (`180 - ASL - 58.5 * ASW`).
- **Presenter-Synchronisation:** Beim Öffnen mit `?presenter=1` schaltet die App in die dedizierte Referentenansicht und tauscht Folienindex sowie Deck-Updates verzögerungsfrei über `BroadcastChannel('document-slide-studio-sync')` aus.
- **P2P & Snapshot:** Natives `RTCPeerConnection`/`RTCDataChannel` mit konfigurierbarem STUN/TURN, `CompressionStream('gzip')` für URL-Hash-Links und UUID-Merge für JSON-Dateien.
