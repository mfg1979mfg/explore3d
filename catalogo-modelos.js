/* Rutas locales únicas de los modelos educativos. */
window.EXPLORA_MODELOS = {
  "sol": "sol",
  "luna": "luna",
  "plantas": "planta",
  "celula": {
    "5": "celula-vegetal",
    "6": "celulas"
  },
  "tierra": {
    "1": "tierra",
    "4": "tierra",
    "5": "capas-tierra"
  },
  "planetas": {
    "3": "sistema-solar",
    "5": "sistema-solar",
    "6": "universo"
  },
  "cuerpo": {
    "1": "cuerpo-basico",
    "2": "sentidos",
    "3": "esqueleto",
    "4": "pulmones",
    "5": "corazon",
    "6": "sistemas-cuerpo"
  },
  "animales": {
    "1": "perro",
    "2": "leon",
    "3": "habitat",
    "4": "habitat",
    "5": "cadena-alimentaria",
    "6": "habitat"
  },
  "dinosaurios": {
    "1": "dinosaurio",
    "2": "dinosaurio",
    "3": "fosil",
    "4": "dinosaurio",
    "5": "extincion",
    "6": "evolucion"
  },
  "geometria": {
    "1": "geometria-1",
    "2": "geometria-2",
    "3": "geometria-3",
    "4": "geometria-4",
    "5": "geometria-5",
    "6": "geometria-6"
  },
  "naturaleza": {
    "1": "ciclo-agua",
    "2": "estados-agua",
    "3": "ciclo-agua"
  },
  "volcan": {
    "4": "volcan",
    "6": "placas-tectonicas"
  },
  "historia": {
    "1": "historia-1",
    "2": "historia-2",
    "3": "historia-3",
    "4": "cabildo",
    "5": "casa-historica",
    "6": "historia-6"
  },
  "geografia": {
    "2": "relieve",
    "3": "mapa",
    "4": "relieve",
    "5": "tierra",
    "6": "tierra"
  }
};
window.modeloExplora = function(modelo,grado){
 const entrada=window.EXPLORA_MODELOS[modelo];
 const nombre=typeof entrada==="string" ? entrada : entrada?.[grado];
 return nombre ? "modelos/"+nombre+".glb" : null;
};
