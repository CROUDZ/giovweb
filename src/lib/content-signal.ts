// Content Signals Policy (contentsignals.org, draft-romm-aipref-contentsignals).
//
// Le choix de Giovanni : tout est autorisé, y compris l'entraînement. Le but
// du site est d'être trouvé, cité et recommandé, par les moteurs de recherche
// comme par les assistants. Pour refuser l'entraînement, passer ai-train à
// « no » et use à « reference ».
//
// Le signal est servi dans l'en-tête HTTP « Content-Signal » de chaque réponse
// (voir next.config.ts), et non comme directive du robots.txt : la spécification
// prévoit les deux emplacements, mais les validateurs de robots.txt (dont celui
// de Lighthouse) comptent toute directive non standard comme une erreur.
export const CONTENT_SIGNAL =
  'search=yes, ai-input=yes, ai-train=yes, use=full';
