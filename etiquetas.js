/* Explora 3D: catálogo de nombres en español; coordenadas en el espacio de cada GLB. */
(() => {
"use strict";
const CATALOGO = {"cabildo":[{"n":"Edificio","p":[-1.905,0.14,0.725]},{"n":"Galería de arcos","p":[-1.47,0.91,0.736]},{"n":"Balcones","p":[-1.705,1.068,0.955]},{"n":"Torre central","p":[-0.415,1.83,0.425]},{"n":"Reloj","p":[0.085,2.215,0.49]},{"n":"Tejado","p":[-2.0,1.92,0.8]}],"cadena-alimentaria":[{"n":"Pasto (productor)","p":[-2.35,1.2,0.15]},{"n":"Conejo (consumidor primario)","p":[-0.0,1.71,0.44]},{"n":"Zorro (consumidor secundario)","p":[2.25,1.72,0.42]},{"n":"Transferencia de materia y energía","p":[-1.65,2.83,0.555]}],"capas-tierra":[{"n":"Corteza","p":[-0.535,3.512,0.182]},{"n":"Manto","p":[-0.951,3.588,0.189]},{"n":"Núcleo externo","p":[-1.13,2.921,0.244]},{"n":"Núcleo interno","p":[-1.35,2.5,0.28]}],"casa-historica":[{"n":"Fachada","p":[-2.055,0.145,0.725]},{"n":"Tejado","p":[-2.15,1.37,0.8]},{"n":"Puerta principal","p":[-0.3,0.215,0.917]},{"n":"Columnas","p":[-0.47,0.315,1.0]},{"n":"Ventanas","p":[-1.62,0.615,0.828]}],"celula-vegetal":[{"n":"Pared celular","p":[-2.865,0.835,0.175]},{"n":"Membrana plasmática","p":[-2.795,0.905,0.32]},{"n":"Citoplasma","p":[-2.745,0.955,0.42]},{"n":"Núcleo","p":[-2.09,2.44,0.68]},{"n":"Nucléolo","p":[-2.09,2.44,0.73]},{"n":"Vacuola central","p":[-1.34,1.91,0.68]},{"n":"Mitocondria","p":[-1.06,2.68,0.67]},{"n":"Cloroplasto","p":[-2.43,2.78,0.65]},{"n":"Aparato de Golgi","p":[-2.13,1.79,0.687]}],"celulas":[{"n":"Pared celular (vegetal)","p":[-2.915,0.835,0.175]},{"n":"Cloroplasto (vegetal)","p":[-2.48,2.78,0.65]},{"n":"Vacuola central (vegetal)","p":[-1.39,1.91,0.68]},{"n":"Núcleo","p":[-2.14,2.44,0.68]},{"n":"Membrana plasmática","p":[-2.845,0.905,0.32]},{"n":"Mitocondria","p":[-1.11,2.68,0.67]},{"n":"Aparato de Golgi","p":[-2.18,1.79,0.687]}],"ciclo-agua":[{"n":"Océano","p":[-3.325,0.405,0.495]},{"n":"Montaña","p":[0.95,0.65,0.95]},{"n":"Nube","p":[-0.62,3.4,0.5]},{"n":"Sol","p":[-2.6,3.7,0.37]},{"n":"Evaporación","p":[-2.234,1.013,0.53]},{"n":"Precipitación","p":[1.332,2.299,0.525]},{"n":"Escorrentía","p":[1.702,1.075,0.575]},{"n":"Infiltración","p":[2.7,1.14,0.585]},{"n":"Condensación","p":[0.007,3.959,0.683]},{"n":"Acumulación","p":[-2.211,0.236,0.683]}],"corazon":[{"n":"Aurícula derecha","p":[-1.35,3.12,0.5]},{"n":"Ventrículo derecho","p":[-1.35,1.54,0.5]},{"n":"Aurícula izquierda","p":[1.35,3.12,0.5]},{"n":"Ventrículo izquierdo","p":[1.35,1.54,0.5]},{"n":"Pulmones","p":[0,4,0.35]},{"n":"Cuerpo","p":[0,0.55,0.35]}],"cuerpo-basico":[{"n":"Cabeza","p":[-0.9,3.29,0.25]},{"n":"Cuello","p":[-0.9,2.9,0.13]},{"n":"Tronco","p":[-0.9,2.3,0.23]},{"n":"Brazo","p":[-1.326,2.728,0.081]},{"n":"Mano","p":[-1.62,1.7,0.1]},{"n":"Pierna","p":[-1.12,1.8,0.15]},{"n":"Pie","p":[-1.17,0.55,0.3]}],"cuerpo-humano":[{"n":"Cabeza","p":[-0.0,0.816,0.146],"v":"front"},{"n":"Tórax","p":[0.006,0.482,0.147],"v":"front"},{"n":"Abdomen","p":[-0.0,0.194,0.113],"v":"front"},{"n":"Brazo","p":[0.234,0.361,0.014],"v":"front"},{"n":"Mano","p":[0.334,-0.048,0.127],"v":"front"},{"n":"Muslo","p":[-0.094,-0.168,0.082],"v":"front"},{"n":"Pierna","p":[0.087,-0.57,-0.007],"v":"front"}],"dinosaurio":[{"n":"Cabeza","p":[0.046,0.873,0.789],"v":"side"},{"n":"Cuello largo","p":[0.068,0.331,0.615],"v":"side"},{"n":"Tronco","p":[0.195,-0.258,0.307],"v":"side"},{"n":"Pata delantera","p":[0.195,-0.78,0.447],"v":"side"},{"n":"Pata trasera","p":[0.164,-0.787,-0.001],"v":"side"},{"n":"Cola","p":[0.029,-0.586,-0.436],"v":"side"}],"esqueleto":[{"n":"Cráneo","p":[-0.0,0.832,0.079],"v":"front"},{"n":"Caja torácica","p":[0.02,0.461,0.08],"v":"front"},{"n":"Pelvis","p":[-0.0,0.124,-0.054],"v":"front"},{"n":"Húmero","p":[-0.209,0.508,-0.068],"v":"front"},{"n":"Fémur","p":[-0.128,-0.172,0.006],"v":"front"},{"n":"Tibia","p":[0.114,-0.563,-0.031],"v":"front"}],"estados-agua":[{"n":"Sólido (hielo)","p":[-1.545,0.25,0.124]},{"n":"Líquido (agua)","p":[0.0,0.165,0.48]},{"n":"Gaseoso (partículas esquemáticas)","p":[1.708,0.539,-0.004]}],"evolucion":[{"n":"Antepasado común","p":[-0.012,0.383,0.523]},{"n":"Linaje A","p":[-2.1,3.36,0.31]},{"n":"Linaje B","p":[-0.0,3.36,0.31]},{"n":"Linaje C","p":[2.1,3.36,0.31]},{"n":"Ramificación","p":[-2.083,2.56,0.212]}],"extincion":[{"n":"Tierra","p":[-1.0,1.15,0.33]},{"n":"Asteroide","p":[1.9,3.25,0.38]},{"n":"Trayectoria ilustrativa","p":[1.709,2.985,0.53]},{"n":"Polvo atmosférico representado","p":[-0.9,2.25,0.32]}],"fosil":[{"n":"Concha fósil enrollada","p":[-0.322,1.006,0.338],"v":"front"},{"n":"Costillas de la concha","p":[-0.483,0.382,0.509],"v":"front"},{"n":"Roca que conserva el fósil","p":[0.329,0.918,0.339],"v":"front"}],"geometria-1":[{"n":"Cuadrado","p":[-1.59,0.27,0.06]},{"n":"Círculo","p":[0.042,1.088,0.06]},{"n":"Triángulo","p":[1.2,1.15,0.06]}],"geometria-2":[{"n":"Cubo","p":[-1.67,0.15,0.45]},{"n":"Esfera","p":[-0.0,0.58,0.46]},{"n":"Cilindro","p":[1.23,0.14,0.4]}],"geometria-3":[{"n":"Cara","p":[-0.635,0.245,0.64]},{"n":"Arista","p":[-0.65,0.23,0.675]},{"n":"Vértice","p":[-0.65,0.23,0.715]}],"geometria-4":[{"n":"Prisma rectangular","p":[-1.392,0.138,0.45]},{"n":"Pirámide cuadrangular","p":[1.0,1.375,0.0]}],"geometria-5":[{"n":"Unidad cúbica","p":[-1.393,0.182,0.455]},{"n":"Cubo de 3 × 3 × 3","p":[-0.956,0.151,0.802]},{"n":"Prisma de 4 × 2 × 2","p":[1.034,0.151,0.802]}],"geometria-6":[{"n":"Unidad cúbica","p":[-3.035,0.455,0.44]},{"n":"Prisma rectangular","p":[-1.966,2.53,0.523]},{"n":"Cubo","p":[2.05,2.557,0.523]}],"habitat":[{"n":"Agua","p":[-2.895,0.755,0.425]},{"n":"Suelo","p":[-3.4,0.315,0.45]},{"n":"Luz solar","p":[-2.85,3.62,0.37]},{"n":"Plantas (productores)","p":[-2.42,1.15,0.28]},{"n":"Pez (consumidor)","p":[-0.8,1.23,0.6]},{"n":"Rana (consumidor)","p":[2.13,1.0,0.69]},{"n":"Descomponedores","p":[-0.1,0.45,0.545]}],"historia-1":[{"n":"Plaza","p":[-1.83,0.137,1.25]},{"n":"Casa","p":[-1.146,0.201,1.192]},{"n":"Escuela","p":[1.156,0.201,1.193]},{"n":"Camino","p":[-0.175,0.17,1.275]},{"n":"Árbol","p":[-1.45,0.75,1.01]}],"historia-2":[{"n":"Pizarrón","p":[-1.305,0.51,-0.755]},{"n":"Pupitre","p":[-1.28,0.68,0.495]},{"n":"Banco","p":[-1.23,0.52,1.0]},{"n":"Cuaderno","p":[-0.978,0.804,0.23]}],"historia-3":[{"n":"Vasija cerámica","p":[-0.0,0.78,0.67]},{"n":"Franja decorativa","p":[0.628,0.58,0.0]}],"historia-6":[{"n":"Cubierta","p":[-1.19,0.245,0.835]},{"n":"Páginas","p":[-1.155,0.285,0.77]},{"n":"Nombre de la Constitución","p":[0.035,0.674,-0.129]},{"n":"Año 1853","p":[0.017,0.674,0.589]}],"leon":[{"n":"Cabeza","p":[0.128,0.43,0.795],"v":"side"},{"n":"Melena","p":[0.319,0.369,0.579],"v":"side"},{"n":"Tronco","p":[0.226,0.011,0.072],"v":"side"},{"n":"Pata delantera","p":[0.192,-0.59,0.444],"v":"side"},{"n":"Pata trasera","p":[0.183,-0.597,-0.475],"v":"side"},{"n":"Cola","p":[0.015,-0.529,-0.772],"v":"side"}],"luna":[{"n":"Superficie lunar","p":[-0.339,0.445,1.383],"v":"front"},{"n":"Mar lunar","p":[0.667,0.445,1.258],"v":"front"},{"n":"Cráter","p":[0.53,-0.148,1.387],"v":"front"}],"mapa":[{"n":"América del Norte","p":[-1.576,2.626,0.04],"v":"front"},{"n":"América del Sur","p":[-1.095,1.488,0.04],"v":"front"},{"n":"Europa","p":[0.241,2.714,0.04],"v":"front"},{"n":"África","p":[0.088,2.079,0.04],"v":"front"},{"n":"Asia","p":[1.423,2.626,0.04],"v":"front"},{"n":"Oceanía","p":[2.036,1.422,0.04],"v":"front"},{"n":"Antártida","p":[-0.022,0.656,0.04],"v":"front"},{"n":"Océano Pacífico","p":[-2.386,1.707,0.04],"v":"front"},{"n":"Océano Atlántico","p":[-0.591,2.013,0.04],"v":"front"},{"n":"Océano Índico","p":[1.16,1.378,0.04],"v":"front"}],"perro":[{"n":"Hocico","p":[0.099,0.552,0.817],"v":"side"},{"n":"Oreja","p":[0.269,0.619,0.55],"v":"side"},{"n":"Tronco","p":[0.273,0.038,0.009],"v":"side"},{"n":"Pata delantera","p":[0.241,-0.516,0.336],"v":"side"},{"n":"Pata trasera","p":[0.175,-0.556,-0.538],"v":"side"},{"n":"Cola","p":[0.09,0.245,-0.812],"v":"side"}],"placas-tectonicas":[{"n":"Manto principalmente sólido","p":[-3.3,0.125,0.3]},{"n":"Placa continental","p":[-0.32,1.76,0.415]},{"n":"Océano","p":[-3.325,2.265,0.33]},{"n":"Placa oceánica","p":[0.048,1.641,0.479]},{"n":"Volcán","p":[1.75,2.32,0.75]},{"n":"Magma local","p":[1.758,2.4,0.506]},{"n":"Convergencia","p":[-2.9,2.95,0.535]}],"planta":[{"n":"Flor","p":[-0.013,0.788,0.161],"v":"front"},{"n":"Tallo","p":[-0.02,0.032,0.055],"v":"front"},{"n":"Hojas","p":[-0.381,-0.002,0.164],"v":"front"},{"n":"Raíz (visible en el corte)","p":[-0.026,-0.611,0.363],"v":"front"}],"pulmones":[{"n":"Tráquea","p":[0.0,3.89,0.31]},{"n":"Bronquios","p":[0.009,2.688,0.623]},{"n":"Bronquiolo","p":[-1.726,1.934,0.51]},{"n":"Diafragma","p":[-0.0,0.959,0.397]},{"n":"Alvéolo","p":[3.16,1.62,0.55]},{"n":"Pulmón derecho lóbulo 1","p":[-1.35,2.98,0.48]},{"n":"Pulmón derecho lóbulo 2","p":[-1.35,2.17,0.48]},{"n":"Pulmón derecho lóbulo 3","p":[-1.35,1.43,0.48]},{"n":"Pulmón izquierdo lóbulo 1","p":[1.35,2.69,0.48]},{"n":"Pulmón izquierdo lóbulo 2","p":[1.35,1.43,0.48]}],"real-celula-vegetal":[{"n":"Pared celular","p":[-0.744,0.345,-0.258],"v":"front"},{"n":"Membrana plasmática","p":[-0.684,0.338,-0.342],"v":"front"},{"n":"Citoplasma","p":[-0.449,0.399,-0.406],"v":"front"},{"n":"Núcleo","p":[0.141,0.11,-0.192],"v":"front"},{"n":"Nucléolo","p":[0.0,0.056,0.009],"v":"front"},{"n":"Vacuola","p":[-0.489,0.043,-0.068],"v":"front"},{"n":"Cloroplasto","p":[0.436,0.593,-0.403],"v":"front"},{"n":"Mitocondria","p":[0.463,0.345,-0.307],"v":"front"}],"real-celulas":[{"n":"Célula vegetal","p":[-0.651,0.331,0.217],"v":"front"},{"n":"Pared celular (vegetal)","p":[-0.926,0.076,0.289],"v":"front"},{"n":"Vacuola central (vegetal)","p":[-0.537,-0.259,0.389],"v":"front"},{"n":"Núcleo (vegetal)","p":[-0.49,0.19,0.204],"v":"front"},{"n":"Célula animal","p":[0.657,0.217,0.362],"v":"front"},{"n":"Núcleo (animal)","p":[0.362,0.029,0.254],"v":"front"},{"n":"Membrana plasmática (animal)","p":[0.804,-0.038,0.362],"v":"front"},{"n":"Citoplasma (animal)","p":[0.268,0.217,0.142],"v":"front"}],"real-ciclo-agua":[{"n":"Nube","p":[-0.423,0.519,0.112],"v":"front"},{"n":"Precipitación representada","p":[0.543,0.08,-0.346],"v":"front"},{"n":"Montaña","p":[0.353,-0.23,-0.202],"v":"front"},{"n":"Vegetación","p":[-0.64,-0.433,0.793],"v":"front"},{"n":"Evaporación (el vapor de agua es invisible)","info":"La evaporación es un cambio de estado; no se marca como una estructura visible."}],"real-corazon":[{"n":"Aorta","p":[-0.05,0.621,0.111]},{"n":"Vena cava superior","p":[-0.333,0.792,-0.102]},{"n":"Tronco pulmonar","p":[0.067,0.354,0.331]},{"n":"Venas pulmonares","p":[0.446,0.25,0.324]},{"n":"Ventrículo derecho","p":[-0.292,-0.363,0.481]},{"n":"Ventrículo izquierdo","p":[0.308,-0.446,0.473]},{"n":"Ápice del corazón","p":[0.092,-0.833,0.468]},{"n":"Aurículas (ver modelo base)","info":"El modelo exterior no muestra las cavidades internas."}],"real-dinosaurio":[{"n":"Cabeza","p":[0.046,0.873,0.789],"v":"side"},{"n":"Cuello largo","p":[0.068,0.331,0.615],"v":"side"},{"n":"Tronco","p":[0.195,-0.258,0.307],"v":"side"},{"n":"Pata delantera","p":[0.195,-0.78,0.447],"v":"side"},{"n":"Pata trasera","p":[0.164,-0.787,-0.001],"v":"side"},{"n":"Cola","p":[0.029,-0.586,-0.436],"v":"side"}],"real-habitat":[{"n":"Plantas acuáticas","p":[-0.329,-0.076,-0.363],"v":"front"},{"n":"Vegetación","p":[-0.705,-0.177,-0.217],"v":"front"},{"n":"Agua de la laguna","p":[-0.497,-0.372,0.062],"v":"front"},{"n":"Rana","p":[0.0,-0.15,0.395],"v":"front"},{"n":"Suelo","p":[-0.779,-0.573,0.546],"v":"front"}],"real-leon":[{"n":"Cabeza","p":[0.128,0.43,0.795],"v":"side"},{"n":"Melena","p":[0.319,0.369,0.579],"v":"side"},{"n":"Tronco","p":[0.226,0.011,0.072],"v":"side"},{"n":"Pata delantera","p":[0.192,-0.59,0.444],"v":"side"},{"n":"Pata trasera","p":[0.183,-0.597,-0.475],"v":"side"},{"n":"Cola","p":[0.015,-0.529,-0.772],"v":"side"}],"real-perro":[{"n":"Hocico","p":[0.099,0.552,0.817],"v":"side"},{"n":"Oreja","p":[0.269,0.619,0.55],"v":"side"},{"n":"Tronco","p":[0.273,0.038,0.009],"v":"side"},{"n":"Pata delantera","p":[0.241,-0.516,0.336],"v":"side"},{"n":"Pata trasera","p":[0.175,-0.556,-0.538],"v":"side"},{"n":"Cola","p":[0.09,0.245,-0.812],"v":"side"}],"real-placas-tectonicas":[{"n":"Manto principalmente sólido","p":[-3.0,-1.43,1.6]},{"n":"Placa oceánica","p":[-3.0,0.115,1.6]},{"n":"Océano","p":[-3.0,0.37,1.6]},{"n":"Placa en subducción","p":[-1.22,0.09,1.66]},{"n":"Placa continental","p":[-1.0,-0.085,1.6]},{"n":"Continente montañoso","p":[1.111,0.829,0.533]},{"n":"Ascenso localizado de magma","p":[1.089,-0.036,1.677]}],"real-planta":[{"n":"Flor","p":[-0.013,0.788,0.161],"v":"front"},{"n":"Tallo","p":[-0.02,0.032,0.055],"v":"front"},{"n":"Hojas","p":[-0.381,-0.002,0.164],"v":"front"},{"n":"Raíz (visible en el corte)","p":[-0.026,-0.611,0.363],"v":"front"}],"real-pulmones":[{"n":"Tráquea","p":[-0.006,0.349,0.089],"v":"front"},{"n":"Bronquios principales","p":[-0.006,0.002,0.1],"v":"front"},{"n":"Pulmón derecho","p":[-0.427,-0.132,0.285],"v":"front"},{"n":"Pulmón izquierdo","p":[0.448,-0.138,0.282],"v":"front"},{"n":"Lóbulo inferior derecho","p":[-0.44,-0.632,0.302],"v":"front"},{"n":"Lóbulo inferior izquierdo","p":[0.448,-0.619,0.304],"v":"front"},{"n":"Alvéolos (ver modelo base)","info":"Son estructuras microscópicas; el modelo exterior no permite verlas."}],"real-relieve":[{"n":"Curso de agua","p":[1.521,0.241,1.669]},{"n":"Montañas","p":[-2.039,0.209,2.052]},{"n":"Meseta","p":[0.109,0.2,2.052]},{"n":"Llanura","p":[1.999,0.201,2.052]}],"real-sistema-solar":[{"n":"Sol","p":[-0.0,0.85,0.85],"v":"top"},{"n":"Mercurio","p":[1.589,0.13,-0.194],"v":"top"},{"n":"Venus","p":[-1.832,0.22,-1.151],"v":"top"},{"n":"Tierra","p":[-0.5,0.23,3.24],"v":"top"},{"n":"Marte","p":[1.392,0.18,-3.39],"v":"top"},{"n":"Júpiter","p":[-5.014,0.61,1.154],"v":"top"},{"n":"Saturno","p":[4.496,0.48,5.453],"v":"top"},{"n":"Anillos de Saturno","p":[4.684,0.409,5.601],"v":"top"},{"n":"Urano","p":[-3.743,0.3,-6.879],"v":"top"},{"n":"Neptuno","p":[7.019,0.29,-5.611],"v":"top"}],"real-tierra":[{"n":"América del Norte","p":[-0.159,0.932,1.155],"v":"front"},{"n":"América del Sur","p":[0.583,-0.064,1.375],"v":"front"},{"n":"Océano Pacífico","p":[-0.953,-0.138,1.139],"v":"front"},{"n":"Océano Atlántico","p":[0.964,0.689,0.907],"v":"front"}],"real-volcan":[{"n":"Cráter","p":[-0.007,0.063,0.137],"v":"front"},{"n":"Columna de cenizas representada","p":[0.135,0.828,0.308],"v":"front"},{"n":"Ladera del volcán","p":[-0.456,-0.458,0.125],"v":"front"},{"n":"Lava superficial","p":[0.368,-0.3,-0.025],"v":"side"},{"n":"Cámara magmática (ver modelo base)","info":"La cámara magmática se encuentra bajo la superficie; se representa en el corte explicativo."}],"relieve":[{"n":"Montaña","p":[-2.1,0.7,0.7]},{"n":"Meseta","p":[-0.73,0.77,0.44]},{"n":"Llanura","p":[1.25,0.63,0.49]}],"sentidos":[{"n":"Ojo (vista)","p":[-1.83,2.69,0.55]},{"n":"Oreja (oído)","p":[-2.45,2.4,0.2]},{"n":"Nariz (olfato)","p":[-1.45,2.27,0.68]},{"n":"Boca (gusto)","p":[-1.45,1.883,0.613]},{"n":"Piel (tacto)","p":[1.262,0.584,0.523]}],"sistema-solar":[{"n":"Sol","p":[-0.0,0.85,0.85],"v":"top"},{"n":"Mercurio","p":[1.589,0.13,-0.194],"v":"top"},{"n":"Venus","p":[-1.832,0.22,-1.151],"v":"top"},{"n":"Tierra","p":[-0.5,0.23,3.24],"v":"top"},{"n":"Marte","p":[1.392,0.18,-3.39],"v":"top"},{"n":"Júpiter","p":[-5.014,0.61,1.154],"v":"top"},{"n":"Saturno","p":[4.496,0.48,5.453],"v":"top"},{"n":"Anillos de Saturno","p":[4.684,0.409,5.601],"v":"top"},{"n":"Urano","p":[-3.743,0.3,-6.879],"v":"top"},{"n":"Neptuno","p":[7.019,0.29,-5.611],"v":"top"}],"sistemas-cuerpo":[{"n":"Encéfalo","p":[-1.75,3.39,0.35]},{"n":"Médula","p":[-1.737,3.05,0.35]},{"n":"Pulmón","p":[-1.95,2.58,0.41]},{"n":"Corazón","p":[-1.65,2.37,0.54]},{"n":"Estómago","p":[-1.61,1.98,0.44]}],"sol":[{"n":"Superficie visible (fotosfera)","p":[-0.042,0.105,0.783],"v":"front"},{"n":"Protuberancia ilustrativa","p":[0.854,0.072,0.084],"v":"front"}],"tierra":[{"n":"América del Norte","p":[-0.159,0.932,1.155],"v":"front"},{"n":"América del Sur","p":[0.583,-0.064,1.375],"v":"front"},{"n":"Océano Pacífico","p":[-0.953,-0.138,1.139],"v":"front"},{"n":"Océano Atlántico","p":[0.964,0.689,0.907],"v":"front"}],"universo":[{"n":"Región central de la galaxia","p":[-0.0,0.26,-0.001],"v":"top"},{"n":"Disco galáctico","p":[-0.501,0.21,-0.282],"v":"top"}],"volcan":[{"n":"Perfil volcánico","p":[-0.5,3.15,0.15]},{"n":"Cámara magmática","p":[-0.0,0.9,0.55]},{"n":"Conducto","p":[0.06,2.15,0.55]},{"n":"Lava en superficie","p":[0.52,2.64,0.485]},{"n":"Nube de cenizas","p":[0.2,3.5,0.39]},{"n":"Cráter","p":[-2.053,3.368,0.623]}]};

const $ = id => document.getElementById(id);
const visor = $("visor");
const scene = document.querySelector("a-scene");
const esAR = !visor && !!scene;
if (!visor && !esAR) return;

const nombreArchivo = raw => String(raw || "").match(/([^/()\s]+)\.glb(?:[?)]|$)/i)?.[1] || "";
const modelosMoviles = new Set([
    "sistema-solar","real-sistema-solar","luna","tierra","real-tierra",
    "real-corazon","real-pulmones","real-planta","real-dinosaurio","real-perro","real-leon",
    "real-ciclo-agua","real-volcan","estados-agua","pulmones"
]);
const vista = item => ({front:["0deg 90deg auto","0m 0m 1m",[0,0,1]],
    side:["90deg 90deg auto","1m 0m 0m",[1,0,0]],
    top:["0deg 1deg auto","0m 1m 0m",[0,1,0]]})[item.v || "front"];
const style = document.createElement("style");
style.textContent = `
#explora-partes{box-sizing:border-box;background:#10243b;color:#fff;border:1px solid #2c547a;border-radius:13px;padding:12px;margin:12px 0;max-width:100%;text-align:left}
#explora-partes[hidden],#explora-partes button[hidden],#explora-ar-etiqueta[hidden]{display:none!important}
#explora-partes h3{margin:0 0 6px;color:#b6e8ff;font-size:17px}
#explora-partes p{margin:5px 0;font-size:13px;line-height:1.4}
#explora-partes .partes-lista{display:flex;flex-wrap:wrap;gap:6px;margin:9px 0}
#explora-partes button{font:600 13px/1.3 Arial,sans-serif!important;white-space:normal;max-width:100%;padding:8px 11px!important;margin:0!important;border:1px solid #497ca1!important;border-radius:9px!important;background:#184266!important;color:white!important;cursor:pointer}
#explora-partes button[aria-pressed="true"]{background:#0f766e!important;border-color:#99f6e4!important}
#explora-partes .parte-ocultar{background:#1f2937!important}
.explora-hotspot,#explora-ar-etiqueta{box-sizing:border-box;border:2px solid #38bdf8!important;background:#fff!important;color:#10243b!important;box-shadow:0 2px 8px #0006!important;border-radius:8px!important;font:700 12px/1.2 Arial,sans-serif!important;padding:7px 9px!important;white-space:normal;max-width:185px;text-align:center;pointer-events:none}
.explora-hotspot:not([data-visible]){opacity:0;pointer-events:none}
#explora-ar-etiqueta{position:fixed;z-index:950;transform:translate(-50%,-110%);margin:0}
#explora-partes.explora-ar-panel{position:fixed;z-index:1100;left:8px;right:8px;bottom:110px;max-height:34vh;overflow:auto;margin:0}
`;
document.head.append(style);

const panel = document.createElement("section");
panel.id = "explora-partes";
panel.hidden = true;
const titulo = document.createElement("h3");
titulo.textContent = "Partes y elementos";
const instrucciones = document.createElement("p");
instrucciones.textContent = "Elegí un nombre para localizarlo en el modelo.";
const lista = document.createElement("div");
lista.className = "partes-lista";
const estado = document.createElement("p");
estado.setAttribute("role","status");
const ocultar = document.createElement("button");
ocultar.type = "button";
ocultar.className = "parte-ocultar";
ocultar.textContent = "Ocultar etiqueta";
ocultar.hidden = true;
panel.append(titulo,instrucciones,lista,estado,ocultar);

let actual = "", datos = [], seleccion = null, etiqueta = null, entity = null, congelado = null;
let frame = 0, arBoton = null, overlay = null, lastStatus = "";
const estadoTexto = txt => { if (lastStatus !== txt) {estado.textContent=txt;lastStatus=txt;} };

function eliminarMarca(restaurar=true){
    cancelAnimationFrame(frame);
    frame=0;
    etiqueta?.remove();
    etiqueta=null;
    if(overlay)overlay.hidden=true;
    const previo=congelado;
    congelado=null;
    if(restaurar && previo?.tipo==="visor" && visor){
        if(previo.reproducia){visor.currentTime=previo.tiempo;visor.play();if($("botonAnimacion"))$("botonAnimacion").textContent="⏸ Pausar animación";}
        else {visor.currentTime=previo.tiempo;visor.pause();}
    }
    if(restaurar && previo?.tipo==="ar"){
        previo.mixer.timeScale=previo.escala;
        previo.mixer.setTime(previo.tiempo);
    }
    seleccion=null;
    ocultar.hidden=true;
    lista.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed","false"));
    estadoTexto("");
}
ocultar.onclick=()=>eliminarMarca();

function congelar(){
    if(!modelosMoviles.has(actual) || congelado)return;
    if(visor && visor.availableAnimations?.length){
        congelado={tipo:"visor",reproducia:!visor.paused,tiempo:visor.currentTime};
        visor.pause();
        visor.currentTime=0;
        if($("botonAnimacion"))$("botonAnimacion").textContent="▶ Reproducir animación";
    } else if(entity?.__exploraMixer){
        const mixer=entity.__exploraMixer;
        congelado={tipo:"ar",mixer,tiempo:mixer.time,escala:mixer.timeScale};
        mixer.setTime(0);
        mixer.timeScale=0;
    }
}

function actualizarDatos(archivo){
    eliminarMarca(false);
    actual=archivo;
    datos=CATALOGO[archivo] || [];
    lista.replaceChildren();
    if(arBoton){arBoton.hidden=!datos.length;arBoton.setAttribute("aria-expanded","false");}
    panel.hidden=esAR || !datos.length;
    titulo.textContent=archivo.includes("corazon")?"Partes del corazón":"Partes y elementos";
    datos.forEach((item,i)=>{
        const boton=document.createElement("button");
        boton.type="button";
        boton.textContent=item.n;
        boton.setAttribute("aria-pressed","false");
        boton.onclick=()=>mostrar(i);
        lista.append(boton);
    });
}

function mostrar(i){
    const item=datos[i];
    if(!item)return;
    eliminarMarca();
    seleccion=item;
    lista.children[i].setAttribute("aria-pressed","true");
    ocultar.hidden=false;
    if(!item.p){estadoTexto(item.info || "Concepto de la actividad, no una estructura visible.");return;}
    congelar();
    const [orbit,normal]=vista(item);
    if(visor){
        visor.autoRotate=false;
        if($("botonRotacion"))$("botonRotacion").textContent="▶ Iniciar giro";
        visor.cameraOrbit=orbit;
        etiqueta=document.createElement("button");
        etiqueta.type="button";
        etiqueta.slot="hotspot-explora-parte";
        etiqueta.className="explora-hotspot";
        etiqueta.dataset.position=item.p.map(n=>n+"m").join(" ");
        etiqueta.dataset.normal=normal;
        etiqueta.dataset.visibilityAttribute="visible";
        etiqueta.tabIndex=-1;
        etiqueta.textContent="● "+item.n;
        visor.append(etiqueta);
        estadoTexto(congelado?"Animación detenida para ubicar la estructura. Ocultá la etiqueta para continuar.":"Ubicación en el modelo: "+item.n+".");
    } else if(entity){
        overlay.textContent="● "+item.n;
        const THREE=window.AFRAME?.THREE;
        if(!THREE)return;
        const anchor=new THREE.Vector3(...item.p);
        const normalLocal=new THREE.Vector3(...vista(item)[2]);
        const world=new THREE.Vector3(),cameraPos=new THREE.Vector3(),localCam=new THREE.Vector3();
        const tick=()=>{
            if(!seleccion || !entity?.isConnected)return;
            const camera=scene.camera;
            const marker=$("marcador");
            const canvas=scene.renderer?.domElement;
            if(camera && canvas && marker?.object3D?.visible){
                entity.object3D.updateWorldMatrix(true,false);
                camera.getWorldPosition(cameraPos);
                localCam.copy(cameraPos);entity.object3D.worldToLocal(localCam);
                const facing=localCam.sub(anchor).dot(normalLocal)>0;
                world.copy(anchor);
                entity.object3D.localToWorld(world);
                world.project(camera);
                const rect=canvas.getBoundingClientRect();
                const visible=facing && world.z>=-1 && world.z<=1 && Math.abs(world.x)<1 && Math.abs(world.y)<1;
                overlay.hidden=!visible;
                if(visible){
                    overlay.style.left=rect.left+(world.x+1)*rect.width/2+"px";
                    overlay.style.top=rect.top+(1-world.y)*rect.height/2+"px";
                    estadoTexto(congelado?"Animación detenida mientras se muestra la etiqueta.":"Ubicación en el modelo: "+item.n+".");
                }else estadoTexto("Giralo o mové el marcador para ver la estructura desde su lado visible.");
            }else{
                overlay.hidden=true;
                estadoTexto("Apuntá al marcador para ver la etiqueta.");
            }
            frame=requestAnimationFrame(tick);
        };
        tick();
    }
}

if(visor){
    visor.insertAdjacentElement("afterend",panel);
    const cargar=()=>actualizarDatos(nombreArchivo(visor.src || visor.getAttribute("src")));
    visor.addEventListener("load",cargar);
    visor.addEventListener("error",()=>{eliminarMarca(false);panel.hidden=true;});
    // Clear old anchors before the viewer switches to a different asset.
    document.querySelectorAll("#btnNatural,#btnExplica").forEach(b=>b.addEventListener("click",()=>{if(b.getAttribute("aria-pressed")!=="true"){eliminarMarca();panel.hidden=true;}},true));
    $("botonAnimacion")?.addEventListener("click",()=>{if(seleccion && congelado)eliminarMarca(false);},true);
    if(visor.loaded)cargar();
}else{
    panel.classList.add("explora-ar-panel");
    document.body.append(panel);
    overlay=document.createElement("span");
    overlay.id="explora-ar-etiqueta";
    overlay.hidden=true;
    document.body.append(overlay);
    arBoton=document.createElement("button");
    arBoton.type="button";
    arBoton.textContent="Partes";
    arBoton.hidden=true;
    arBoton.setAttribute("aria-expanded","false");
    const controles=document.querySelector(".controles");
    controles?.append(arBoton);
    arBoton.onclick=()=>{
        const abrir=panel.hidden;
        panel.hidden=!abrir;
        arBoton.setAttribute("aria-expanded",String(abrir));
        if(abrir && controles){
            const r=controles.getBoundingClientRect();
            panel.style.bottom=Math.max(10,innerHeight-r.top+6)+"px";
        }else eliminarMarca();
    };
    const conectar=()=>{
        entity=document.querySelector("#modelo3d [gltf-model]");
        if(!entity)return;
        const cargar=()=>actualizarDatos(nombreArchivo(entity.dataset.exploraArchivo || entity.getAttribute("gltf-model")));
        entity.addEventListener("model-loaded",cargar,{once:true});
        entity.addEventListener("model-error",()=>{eliminarMarca(false);panel.hidden=true;arBoton.hidden=true;});
        if(entity.getObject3D?.("mesh"))cargar();
    };
    conectar();
}
window.addEventListener("pagehide",()=>eliminarMarca(false));
})();
