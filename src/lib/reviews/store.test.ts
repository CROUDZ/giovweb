import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

// Le stockage écrit de vrais fichiers : on le fait travailler dans un dossier
// temporaire (LOG_DIR est lu au chargement du module, d'où l'import retardé).
const dir = await mkdtemp(join(tmpdir(), 'avis-'));
vi.stubEnv('LOG_DIR', dir);

const {
  addReview,
  deleteReview,
  readFeaturedReviews,
  readReviews,
  setReviewFeatured,
} = await import('./store');

const avis = (name: string, rating = 5) => ({
  name,
  role: '',
  link: '',
  email: 'client@exemple.fr',
  rating,
  text: `Avis de ${name} : travail propre, livré dans les délais annoncés.`,
});

describe('stockage des avis', () => {
  it('garde le texte exact et rend les avis du plus récent au plus ancien', async () => {
    const premier = await addReview(avis('Camille'));
    // Les horodatages doivent différer pour que l'ordre soit vérifiable
    await new Promise((resolve) => setTimeout(resolve, 5));
    const second = await addReview(avis('Dominique', 2));

    const reviews = await readReviews();
    expect(reviews.map((review) => review.id)).toEqual([second.id, premier.id]);
    expect(reviews[0].text).toBe(avis('Dominique').text);
    // Une note basse n'est pas écartée
    expect(reviews[0].rating).toBe(2);
    // L'activité et le lien vides deviennent null, l'e-mail est conservé
    expect(reviews[1].role).toBeNull();
    expect(reviews[1].link).toBeNull();
    expect(reviews[1].email).toBe('client@exemple.fr');
  });

  it('reprend un avis sur l’accueil sans toucher à son texte', async () => {
    const [recent] = await readReviews();
    expect(await setReviewFeatured(recent.id, true)).toBe(true);

    const featured = await readFeaturedReviews();
    expect(featured.map((review) => review.id)).toEqual([recent.id]);
    expect(featured[0].text).toBe(recent.text);
    // La version publique ne transporte pas l'adresse de l'auteur
    expect(featured[0]).not.toHaveProperty('email');

    await setReviewFeatured(recent.id, false);
    expect(await readFeaturedReviews()).toEqual([]);
  });

  it('ne retire que l’avis demandé', async () => {
    const before = await readReviews();
    await deleteReview(before[0].id);

    const after = await readReviews();
    expect(after.map((review) => review.id)).toEqual([before[1].id]);
  });

  it('ignore un identifiant inconnu', async () => {
    expect(await setReviewFeatured('inconnu', true)).toBe(false);
    const before = await readReviews();
    await deleteReview('inconnu');
    expect(await readReviews()).toEqual(before);
  });
});
