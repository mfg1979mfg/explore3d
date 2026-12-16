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

/* V4: variantes visuales; se conservan todos los modelos de la V3. */
window.EXPLORA_VARIANTES={
  "corazon": [
    "real-corazon",
    "naturalista",
    "Observá el aspecto externo y la contracción ilustrativa de aurículas y ventrículos. No reproduce con exactitud el ciclo cardíaco ni muestra la sangre dentro del corazón. Cambiá a Vista explicativa para seguir el circuito de la sangre."
  ],
  "pulmones": [
    "real-pulmones",
    "naturalista",
    "Observá la expansión y retracción ilustrativas del tejido pulmonar. La respiración depende del diafragma y los músculos respiratorios. Cambiá a Vista explicativa para identificar lóbulos y alvéolos."
  ],
  "volcan": [
    "real-volcan",
    "naturalista",
    "Observá la salida de material incandescente, la lava superficial y las partículas de ceniza. La animación es artística, sin escala temporal ni una predicción de una erupción real."
  ],
  "perro": [
    "real-perro",
    "animada",
    "Observá pequeños movimientos de cabeza, cola y respiración. Es una representación artística de un perro en reposo; no es una captura del movimiento de un animal real."
  ],
  "leon": [
    "real-leon",
    "animada",
    "Observá movimientos suaves de cabeza, cola y respiración. Es una reconstrucción artística, no un registro de comportamiento real."
  ],
  "dinosaurio": [
    "real-dinosaurio",
    "animada",
    "Este saurópodo de aspecto naturalista mueve el cuello y la cola de forma ilustrativa. Su apariencia y movimiento no son una reconstrucción paleontológica certificada."
  ],
  "planta": [
    "real-planta",
    "animada",
    "La parte aérea se mueve suavemente como con una brisa; las raíces quedan fijas. El movimiento no representa crecimiento ni fotosíntesis."
  ],
  "celula-vegetal": [
    "real-celula-vegetal",
    "naturalista",
    "Vista artística de una célula vegetal: colores y proporciones ilustrativos. No es una micrografía; usá la vista explicativa para identificar las estructuras con precisión didáctica."
  ],
  "celulas": [
    "real-celulas",
    "naturalista",
    "Comparación artística de células animal y vegetal. La forma y los colores son orientativos; no son imágenes microscópicas. Cambiá de vista para observar la leyenda."
  ],
  "habitat": [
    "real-habitat",
    "naturalista",
    "Diorama tridimensional de una laguna imaginaria. En la vista explicativa se distinguen seres vivos, factores no vivos y relaciones del ecosistema."
  ],
  "ciclo-agua": [
    "real-ciclo-agua",
    "naturalista",
    "Paisaje tridimensional con precipitación animada. Las gotas representan agua líquida; el vapor de agua es invisible. En la vista explicativa podés seguir el ciclo completo."
  ],
  "sistemas-cuerpo": [
    "cuerpo-humano",
    "naturalista",
    "Representación artística del cuerpo humano que muestra principalmente músculos y algunas estructuras visibles. El esquema explicativo permite relacionar varios sistemas; no es un atlas anatómico."
  ],
  "tierra": [
    "real-tierra",
    "naturalista",
    "La superficie utiliza una imagen Blue Marble de NASA. Alterná con el mapa cartográfico. El giro se acelera para explorar; no está a escala de tiempo ni representa la inclinación axial."
  ],
  "sistema-solar": [
    "real-sistema-solar",
    "naturalista",
    "Sistema solar de ocho planetas con texturas planetarias basadas en mapas e imágenes de Solar System Scope. Las órbitas, tamaños, distancias y velocidades se representan de manera didáctica y no están a escala. Venus muestra una textura de su superficie; en observaciones visibles normalmente la cubren nubes. Texturas: Solar System Scope (CC BY 4.0)."
  ],
  "relieve": [
    "real-relieve",
    "naturalista",
    "Paisaje tridimensional generado para explorar montañas, meseta, llanura y curso de agua. No representa un lugar geográfico específico ni un mapa topográfico de Argentina."
  ],
  "placas-tectonicas": [
    "real-placas-tectonicas",
    "naturalista",
    "Corte tridimensional ilustrativo de una zona de subducción con continente y océano. Las flechas representan movimiento de las placas; el manto es principalmente sólido. No está a escala."
  ]
};
window.varianteExplora=function(modelo,grado){
 const ruta=window.modeloExplora(modelo,grado);
 const nombre=ruta?.replace(/^modelos\//,"").replace(/\.glb$/,"");
 const v=window.EXPLORA_VARIANTES[nombre];
 return v ? {ruta:"modelos/"+v[0]+".glb",tipo:v[1],nota:v[2]} : null;
};
window.modeloExploraVista=function(modelo,grado,vista){
 const variante=window.varianteExplora(modelo,grado);
 return vista!=="explicativa"&&variante ? variante.ruta : window.modeloExplora(modelo,grado);
};
