// Configurazione di Capodanno delle Star.
// Copia questi due valori da Supabase: Project Settings > API (oppure "Connect" in alto).
// La chiave "anon" / "publishable" è pubblica per natura: i dati sono protetti dalle funzioni del database.
window.CAPODANNO_CONFIG = {
  SUPABASE_URL: "INSERISCI_QUI_URL",
  SUPABASE_ANON_KEY: "INSERISCI_QUI_ANON_KEY",
  ADMIN_DOMAIN: "capodanno.app",   // l'admin entra con "admin" = admin@capodanno.app

  NOME_APP: "Capodanno delle Star",

  // Titoli dei giochi (cambiali quando vuoi)
  GIOCHI: {
    1: "Impersonifica chi?",
    2: "Sfida a squadre",
    3: "Sfida a squadre",
    4: "Sfida a squadre",
    5: "La prova dell'admin",
    6: "Sfida a squadre"
  }
};
