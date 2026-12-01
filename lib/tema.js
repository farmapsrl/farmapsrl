// Corrispondenze tra i dati del sito e le classi di colore definite in styles/tema.css.

// Zona (provincia) → classe della riga colorata
export const classeZona = { Pavia: "zona-pv", Milano: "zona-mi", Piacenza: "zona-pc" };

// Ordine in cui mostrare le zone
export const zone = ["Pavia", "Milano", "Piacenza"];

// Categoria di servizi → suffisso della classe di colore (cat-…)
export const coloreCategoria = {
  "Cuore": "cuore",
  "Analisi e test": "analisi",
  "Prevenzione": "prev",
  "Servizi al cittadino": "citt",
  "Gestione terapia": "terapia",
  "Specialisti in sede": "spec",
  "Altri servizi": "altri",
};
