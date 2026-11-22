// Transmet un message déjà rédigé au formulaire de contact : par un
// événement quand il est sur la même page, sinon par le stockage de session
// le temps d'aller sur l'accueil.

export const PREFILL_CONTACT_EVENT = 'assistant:prefill-contact';

const STORAGE_KEY = 'contact-prefill';

export const prefillContact = (message: string) => {
  if (document.getElementById('contact')) {
    window.dispatchEvent(
      new CustomEvent(PREFILL_CONTACT_EVENT, { detail: message })
    );
    return true;
  }
  try {
    sessionStorage.setItem(STORAGE_KEY, message);
  } catch {
    // Stockage indisponible (navigation privée stricte) : le visiteur
    // retrouve un formulaire vide, sans erreur
  }
  return false;
};

// Lit puis efface le message en attente, s'il y en a un
export const takeContactPrefill = () => {
  try {
    const message = sessionStorage.getItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    return message;
  } catch {
    return null;
  }
};
