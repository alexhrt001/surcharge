/* Réglages du compte en ligne (Supabase > Project Settings > API).
   Mets uniquement l'URL du projet et la clé publique "anon" / "publishable".
   JAMAIS la clé "service_role" / "secret".
   Laissé vide : l'app marche quand même, mais tout reste sur le téléphone. */
window.SURCHARGE_CONFIG = {
  supabaseUrl: '',
  supabaseKey: ''
};
