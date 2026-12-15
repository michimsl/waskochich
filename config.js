// Hier trägst du deine Supabase-Daten ein (Supabase → Project Settings → API).
// Bleiben die Felder leer, läuft die App im Demo-Modus (Speicherung nur im Browser).
// Der "anon"/"publishable" Schlüssel darf öffentlich sein – die Daten schützt die Datenbank selbst (Row Level Security).
window.KOCHBUCH_CONFIG = {
  supabaseUrl: 'https://gunvsswhejmqhoftlthd.supabase.co',      // z. B. 'https://abcdefgh.supabase.co'
  supabaseAnonKey: 'sb_publishable_0_KFN2_2-XiLuJbtD3zV-g_4SUq946Z',  // der lange Schlüssel "anon public" bzw. "publishable key"
  registrierung: true,  // auf false setzen, um den Registrieren-Link auszublenden
  ki: true,             // Rezept-Erkennung mit Claude (braucht die Edge Function "rezept-erkennen", siehe ANLEITUNG.md)
  // Für Impressum und Datenschutzerklärung (Pflicht für eine öffentliche Website in Deutschland)
  betreiber: {
    name: 'Michael Musiol',  // Vor- und Nachname, z. B. 'Max Mustermann'
    strasse: 'Hauptstraße 62',  // Straße und Hausnummer (eine Adresse, unter der dich Post erreicht)
    ort: '85737 Ismaning',  // PLZ und Ort, z. B. '80331 München'
    email: 'info@waskochi.ch'  // Kontakt-Mail, z. B. 'hallo@waskochi.ch'
  }
};
