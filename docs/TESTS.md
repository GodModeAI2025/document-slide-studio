# Test- & Verifikationsplan – Dokumenten- & Präsentations-Studio

| ID | Prüfbereich | Vorgehen | Erwartetes Ergebnis | Status |
|---|---|---|---|---|
| T1 | Dokument-Editor | Formatierungen anwenden, zwischen WYSIWYG und Markdown umschalten | Inhalte bleiben erhalten; Gliederung und Lesbarkeitswerte aktualisieren sich live | Verifiziert |
| T2 | Lesbarkeitsanalyse | Text eingeben und Kennzahlen prüfen | Wörter, Lesezeit und Flesch-Index Deutsch werden plausibel berechnet | Verifiziert |
| T3 | Folien-Editor & Vollbild | Folien hinzufügen, Layout/Theme wechseln, Vollbild starten | Folien rendern korrekt; Pfeiltasten navigieren flüssig | Verifiziert |
| T4 | Referentenansicht | „Referentenansicht öffnen“ klicken und im Haupttab Folien wechseln | Zweiter Tab folgt live, zeigt nächste Folie, Notizen und Timer | Verifiziert |
| T5 | Export & Kollaboration | HTML/MD/JSON exportieren, URL-Hash-Link generieren, JSON-Merge ausführen | Downloads funktionieren; Snapshot-Link stellt Zustand wieder her | Verifiziert |
| T6 | Syntax & Zero-CDN | Script-Block per `new Function` prüfen; HTML auf externe CDNs prüfen | 0 Syntaxfehler, 0 externe Ressourcen | Verifiziert |
