# Produkt-Spezifikation (Spec) – Dokumenten- & Präsentations-Studio

## 1. Zielsetzung
Konsolidiertes Schreib-, Analyse- und Präsentationswerkzeug für Berichte, Konzepte, Artikel und Vorträge – komplett offline im Browser nutzbar.

## 2. Kernfunktionen
1. **Dokument-Editor (doc):**
   - Mehrere Dokumente verwalten (Neu, Umbenennen, Bearbeiten).
   - Formatierungsleiste + WYSIWYG/Markdown-Toggle mit bidirektionaler Konvertierung.
   - Gliederungs-Sidebar aus H1/H2/H3-Überschriften.
   - Live-Textanalyse (Wörter, Zeichen, Absätze, Lesezeit, Flesch-Index Deutsch nach Amstad).
   - A4-Drucklayout über `@media print`.
2. **Präsentations-Modus (slides):**
   - Folien-Liste (Neu, Duplizieren, Löschen, Hoch/Runter).
   - Layouts: Titel, Inhalt, Zwei Spalten, Zitat; Themes: Hell-Violett, Redaktion-Dunkel, Smaragd-Klar.
   - Sprechernotizen pro Folie.
   - Vollbild-Modus + zweite Tab-Referentenansicht (`?presenter=1`) synchronisiert via `BroadcastChannel`, inkl. Next-Slide-Vorschau und Timer.
3. **Kollaboration & Export:**
   - 4-Schichten-Kollaboration (`BroadcastChannel`, WebRTC P2P, URL-Hash-Snapshot, JSON-Merge).
   - Export als Markdown (`.md`), druckbares HTML (`.html`) und JSON (`.json`).

## 3. Datenmodell (schemaVersion: 1)
Enthält `documents[]` (`id`, `title`, `markdown`, `updatedAt`) und `deck` (`title`, `theme`, `updatedAt`, `slides[]` mit `id`, `layout`, `title`, `subtitle`, `body`, `col2`, `notes`).
