import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '4.1.0:0',
  releaseNotes: {
    en_US: `Updates DVinyl to 4.1.0. This release contains security fixes, so updating is recommended.

- Games can be shown as 3D boxes. Add your ScreenScraper account in Metadata API Keys to get the original artwork.
- Rate the condition of each part of a copy, such as disc and sleeve. Existing sleeve conditions are moved over automatically.
- Share links can also open your wishlist (off by default).
- Browse all the games of a console, filter duplicates, and step from one item to the next.
- AI Assist works with the current Claude and OpenAI models.

Before updating, make a backup. A DVinyl export made on 4.1.0 cannot be restored on an older version.

[Full upstream release notes](https://github.com/Kyonew/DVinyl/releases/tag/v4.1.0)`,
    es_ES: `Actualiza DVinyl a la versión 4.1.0. Esta versión contiene correcciones de seguridad, por lo que se recomienda actualizar.

- Los juegos se pueden mostrar como cajas en 3D. Añade tu cuenta de ScreenScraper en Claves API de metadatos para obtener las ilustraciones originales.
- Valora el estado de cada parte de una copia, como el disco y la funda. Los estados de funda existentes se trasladan automáticamente.
- Los enlaces compartidos también pueden abrir tu lista de deseos (desactivado por defecto).
- Explora todos los juegos de una consola, filtra los duplicados y pasa de un artículo al siguiente.
- El asistente de IA funciona con los modelos actuales de Claude y OpenAI.

Antes de actualizar, haz una copia de seguridad. Una exportación de DVinyl hecha en 4.1.0 no se puede restaurar en una versión anterior.

[Notas completas de la versión original](https://github.com/Kyonew/DVinyl/releases/tag/v4.1.0)`,
    de_DE: `Aktualisiert DVinyl auf 4.1.0. Diese Version enthält Sicherheitskorrekturen, daher wird das Update empfohlen.

- Spiele können als 3D-Boxen angezeigt werden. Trage dein ScreenScraper-Konto unter Metadaten-API-Schlüssel ein, um die Originalgrafiken zu erhalten.
- Bewerte den Zustand jedes Teils eines Exemplars, etwa Platte und Hülle. Vorhandene Hüllenzustände werden automatisch übernommen.
- Freigabelinks können auch deine Wunschliste öffnen (standardmäßig aus).
- Durchstöbere alle Spiele einer Konsole, filtere Duplikate und blättere von einem Eintrag zum nächsten.
- Der KI-Assistent funktioniert mit den aktuellen Modellen von Claude und OpenAI.

Erstelle vor dem Update ein Backup. Ein mit 4.1.0 erstellter DVinyl-Export kann nicht in einer älteren Version wiederhergestellt werden.

[Vollständige Versionshinweise des Projekts](https://github.com/Kyonew/DVinyl/releases/tag/v4.1.0)`,
    pl_PL: `Aktualizuje DVinyl do wersji 4.1.0. To wydanie zawiera poprawki bezpieczeństwa, dlatego aktualizacja jest zalecana.

- Gry można wyświetlać jako pudełka 3D. Dodaj swoje konto ScreenScraper w Klucze API metadanych, aby uzyskać oryginalne grafiki.
- Oceniaj stan każdej części egzemplarza, na przykład płyty i okładki. Istniejące oceny stanu okładek są przenoszone automatycznie.
- Linki udostępniania mogą też otwierać listę życzeń (domyślnie wyłączone).
- Przeglądaj wszystkie gry na daną konsolę, filtruj duplikaty i przechodź od jednej pozycji do następnej.
- Asystent AI działa z aktualnymi modelami Claude i OpenAI.

Przed aktualizacją wykonaj kopię zapasową. Eksportu DVinyl utworzonego w wersji 4.1.0 nie można przywrócić w starszej wersji.

[Pełne informacje o wydaniu](https://github.com/Kyonew/DVinyl/releases/tag/v4.1.0)`,
    fr_FR: `Met à jour DVinyl vers la version 4.1.0. Cette version contient des correctifs de sécurité : la mise à jour est recommandée.

- Les jeux peuvent être affichés sous forme de boîtes en 3D. Ajoutez votre compte ScreenScraper dans Clés API de métadonnées pour obtenir les illustrations d'origine.
- Évaluez l'état de chaque partie d'un exemplaire, comme le disque et la pochette. Les états de pochette existants sont repris automatiquement.
- Les liens de partage peuvent aussi ouvrir votre liste de souhaits (désactivé par défaut).
- Parcourez tous les jeux d'une console, filtrez les doublons et passez d'un élément au suivant.
- L'assistant IA fonctionne avec les modèles actuels de Claude et d'OpenAI.

Avant la mise à jour, faites une sauvegarde. Un export DVinyl créé avec la version 4.1.0 ne peut pas être restauré sur une version antérieure.

[Notes de version complètes](https://github.com/Kyonew/DVinyl/releases/tag/v4.1.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
