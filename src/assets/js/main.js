// Punto d'ingresso: ogni funzione sta nel suo modulo ed esce subito
// se gli elementi che le servono non sono nella pagina.
import { initMenu } from "./modules/menu.js";
import { initFilter } from "./modules/filter.js";

initMenu();
initFilter();
