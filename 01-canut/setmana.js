/* MENÚ DE LA SETMANA — lo único que hay que cambiar cada semana.
   - dates: el texto de la semana en los tres idiomas.
   - Cada plato lleva su nombre en catalán (ca), castellano (es) e inglés (en).
   - "supl" es el suplemento (opcional), por ejemplo "+3 €".
   Ejemplo copiado de un menú real de Canut (foto de Google Maps), pendiente de confirmar. */
window.SETMANA = {
  dates: { ca: "Del 11 al 15 de novembre", es: "Del 11 al 15 de noviembre", en: "11 – 15 November" },
  preu: "16,90 €",
  primers: [
    { ca: "Crema de burrata amb albergínia al forn, tomàquet sec i ruca", es: "Crema de burrata con berenjena asada, tomate seco y rúcula", en: "Burrata cream, roast aubergine, sun-dried tomato and rocket" },
    { ca: "Spaghetti a la bolonyesa", es: "Espaguetis a la boloñesa", en: "Spaghetti bolognese" },
    { ca: "Calls amb cigrons", es: "Callos con garbanzos", en: "Tripe stew with chickpeas" }
  ],
  segons: [
    { ca: "Ragout de vedella", es: "Ragú de ternera", en: "Veal ragout" },
    { ca: "Llobarro amb sofregit d'all", es: "Lubina con sofrito de ajo", en: "Sea bass with garlic sofrito", supl: "+3 €" },
    { ca: "Cap de llom de porc amb patates", es: "Mogote de cerdo con patatas", en: "Pork neck with potatoes" }
  ],
  postres: [
    { ca: "Lemon curd", es: "Crema de limón", en: "Lemon curd" },
    { ca: "Cremós de xocolata amb AOVE i torradetes cruixents", es: "Cremoso de chocolate con AOVE y tostas crujientes", en: "Chocolate cream with olive oil and crisp toasts" }
  ]
};
