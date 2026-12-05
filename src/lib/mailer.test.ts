import { describe, expect, it } from 'vitest';
import { emailPayload } from './mailer';

const base = {
  from: { address: 'contact@giovweb.fr', name: 'Formulaire du site' },
  to: 'giov.di.via@gmail.com',
  subject: 'Nouveau message',
  text: 'Bonjour',
  html: '<p>Bonjour</p>',
};

describe('emailPayload', () => {
  it('renomme replyTo en reply_to, le nom que l’API attend', () => {
    const payload = emailPayload({ ...base, replyTo: 'visiteur@exemple.fr' });

    expect(payload).toMatchObject({ reply_to: 'visiteur@exemple.fr' });
    expect(payload).not.toHaveProperty('replyTo');
  });

  it('omet reply_to quand le visiteur n’a pas d’adresse de réponse', () => {
    expect(emailPayload(base)).not.toHaveProperty('reply_to');
  });

  it('laisse les autres champs intacts', () => {
    expect(emailPayload({ ...base, replyTo: 'visiteur@exemple.fr' })).toEqual({
      ...base,
      reply_to: 'visiteur@exemple.fr',
    });
  });
});
