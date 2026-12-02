import { SchemaPath, validate } from '@angular/forms/signals';

export const BLACKLISTED_EMAILS: readonly string[] = [
  '@insat.ucar.tn', // Bloque tous les emails de ce domaine
  'tesnime.jamali@gmail.com',
];

export function blacklist(
  path: SchemaPath<string>,
  entries: readonly string[] = BLACKLISTED_EMAILS,
  message = 'Cet email est blacklisté'
): void {
  const normalizedEntries = entries.map((entry) => entry.trim().toLowerCase());

  validate(path, ({ value }) => {
    const email = value().trim().toLowerCase();
    if (!email) return null;

    const isBlacklisted = normalizedEntries.some((entry) =>
      entry.startsWith('@') ? email.endsWith(entry) : email === entry
    );

    return isBlacklisted ? { kind: 'blacklist', message } : null;
  });
}
