
// ==========================================
// EXPLORA 3D - VERSION ACTUALIZADA
// ==========================================

let gradoActual = 0;
let temaActual = 0;
let preguntaActual = 0;
let puntaje = 0;
let respondida = false;
let mensajeAudio = null;

// ==========================================
// CONTENIDOS EDUCATIVOS
// ==========================================

const datos = {

1: [

['🐶','Animales domésticos',
'Los animales domésticos viven cerca de las personas. Necesitan alimento, agua y cuidados.',
'animales',
['¿Cuál es un animal doméstico?',['🐶 Perro','🦁 León','🐊 Cocodrilo'],0],
['¿Qué necesita un perro?',['Juguetes solamente','💧 Agua y alimento','Televisión'],1]],

['🌱','Las plantas',
'Las plantas necesitan agua, luz y aire para crecer.',
'plantas',
['¿Cuál es una planta?',['🚗 Auto','🌻 Girasol','⚽ Pelota'],1],
['¿Con qué regamos las plantas?',['Piedras','Sal','💧 Agua'],2]],

['🧍','Mi cuerpo',
'Nuestro cuerpo tiene cabeza, tronco, brazos y piernas.',
'cuerpo',
['¿Con qué caminamos?',['Orejas','🦵 Piernas','Nariz'],1],
['¿Con qué agarramos objetos?',['✋ Manos','Ojos','Orejas'],0]],

['🔺','Figuras geométricas',
'El círculo es redondo, el cuadrado tiene cuatro lados iguales y el triángulo tiene tres lados.',
'geometria',
['¿Cuál es el círculo?',['🔺','🟦','🔴'],2],
['¿Cuál tiene tres lados?',['🔺 Triángulo','🔴 Círculo','🟦 Cuadrado'],0]],

['☀️','El Sol',
'El Sol es una estrella que nos da luz y calor.',
'sol',
['¿Qué nos ilumina durante el día?',['☀️ Sol','🌙 Luna','Piedra'],0],
['¿Qué nos proporciona el Sol?',['Nieve','Luz y calor','Caramelos'],1]],

['🦕','Los dinosaurios',
'Los dinosaurios vivieron hace millones de años.',
'dinosaurios',
['¿Cuál es un dinosaurio?',['🐈','🐕','🦕'],2],
['¿Cuándo vivieron los grandes dinosaurios?',['Hace millones de años','Ayer','La semana pasada'],0]],

['🌧️','La lluvia',
'La lluvia ocurre cuando las gotas de agua de las nubes caen hacia la Tierra.',
'naturaleza',
['¿De dónde cae la lluvia?',['Árboles','☁️ Nubes','Casas'],1],
['¿Qué nos protege de la lluvia?',['Anteojos','Pelota','☂️ Paraguas'],2]],

['🏠','Mi comunidad',
'En nuestra comunidad encontramos casas, escuelas, plazas y lugares de trabajo.',
'historia',
['¿Dónde vamos a aprender?',['🏫 Escuela','Garaje','Río'],0],
['¿Dónde podemos jugar al aire libre?',['Hospital','🌳 Plaza','Banco'],1]],

['🌎','Nuestro planeta',
'La Tierra es el planeta donde vivimos. Tiene agua, aire y seres vivos.',
'tierra',
['¿En qué planeta vivimos?',['Saturno','Marte','🌎 Tierra'],2],
['¿Qué encontramos en nuestro planeta?',['Plantas y animales','Solo piedras','Solo fuego'],0]]

],

2: [

['🦁','Animales salvajes',
'Los animales salvajes viven en ambientes naturales y buscan su alimento.',
'animales',
['¿Cuál es salvaje?',['Perro','León','Gato'],1],
['¿Dónde vive un pez?',['Casa','Árbol','Agua'],2]],

['🌳','Partes de una planta',
'Muchas plantas tienen raíz, tallo, hojas, flores y frutos.',
'plantas',
['¿Qué parte absorbe agua del suelo?',['Raíz','Flor','Fruto'],0],
['¿Qué sostiene las hojas?',['Flor','Tallo','Semilla'],1]],

['👁️','Los cinco sentidos',
'La vista, el oído, el olfato, el gusto y el tacto nos permiten conocer el entorno.',
'cuerpo',
['¿Qué sentido usamos para escuchar música?',['Vista','Gusto','Oído'],2],
['¿Qué sentido reconoce un perfume?',['Olfato','Tacto','Vista'],0]],

['🧊','Cuerpos geométricos',
'El cubo, la esfera y el cilindro son cuerpos tridimensionales.',
'geometria',
['¿A qué cuerpo se parece una pelota?',['Cubo','Esfera','Pirámide'],1],
['¿A qué cuerpo se parece una lata?',['Esfera','Cubo','Cilindro'],2]],

['🌙','La Luna',
'La Luna es el satélite natural de la Tierra y refleja la luz del Sol.',
'luna',
['¿Alrededor de qué planeta gira?',['Tierra','Marte','Saturno'],0],
['¿De dónde recibe luz?',['Nubes','Sol','Casas'],1]],

['🦖','Tipos de dinosaurios',
'Algunos dinosaurios comían plantas y otros animales.',
'dinosaurios',
['¿Qué comían los herbívoros?',['Piedras','Carne','Plantas'],2],
['¿Qué comían los carnívoros?',['Carne','Flores','Arena'],0]],

['💧','Estados del agua',
'El agua puede estar en estado sólido, líquido y gaseoso.',
'naturaleza',
['¿En qué estado está el hielo?',['Gaseoso','Sólido','Líquido'],1],
['¿Y el agua de un vaso?',['Sólido','Gaseoso','Líquido'],2]],

['🏫','La escuela de antes',
'Las escuelas, los útiles y las formas de enseñar cambiaron con el tiempo.',
'historia',
['¿Qué objeto se utiliza hoy en muchas escuelas?',['Computadora','Carreta','Arado'],0],
['¿Qué permite conocer la escuela del pasado?',['Pelota','Fotografías antiguas','Botella'],1]],

['🏔️','Los paisajes',
'Existen paisajes naturales y paisajes modificados por las personas.',
'geografia',
['¿Cuál es un elemento natural?',['Edificio','Puente','Montaña'],2],
['¿Cuál fue construido por personas?',['Puente','Río','Montaña'],0]]

],

3: [

['🐠','Hábitats de los animales',
'Los animales poseen características que les permiten vivir en distintos ambientes.',
'animales',
['¿Qué permite respirar bajo el agua a los peces?',['Pulmones','Branquias','Alas'],1],
['¿Qué ambiente es adecuado para un camello?',['Océano','Glaciar','Desierto'],2]],

['🌻','Ciclo de vida vegetal',
'Las plantas nacen, crecen, se reproducen y mueren. Muchas comienzan a partir de una semilla.',
'plantas',
['¿Cómo se llama el comienzo del crecimiento de una semilla?',['Germinación','Evaporación','Digestión'],0],
['¿Qué permite formar nuevas plantas?',['Piedras','Semillas','Plástico'],1]],

['🦴','El esqueleto',
'Los huesos sostienen el cuerpo y protegen órganos importantes.',
'cuerpo',
['¿Qué huesos protegen el cerebro?',['Costillas','Fémur','Cráneo'],2],
['¿Qué protege el corazón y los pulmones?',['Caja torácica','Manos','Rodillas'],0]],

['📐','Caras, aristas y vértices',
'Los poliedros poseen caras planas, aristas y vértices.',
'geometria',
['¿Cuántas caras tiene un cubo?',['Cuatro','Seis','Ocho'],1],
['¿Cuántos vértices tiene?',['Cuatro','Seis','Ocho'],2]],

['🪐','Los planetas',
'Ocho planetas giran alrededor del Sol.',
'planetas',
['¿Cuántos planetas tiene el sistema solar?',['Ocho','Cinco','Doce'],0],
['¿Cuál está más cerca del Sol?',['Tierra','Mercurio','Neptuno'],1]],

['🦴','Los fósiles',
'Los fósiles son restos o huellas de organismos del pasado.',
'dinosaurios',
['¿Qué puede ser un fósil?',['Botella nueva','Juguete','Huella antigua conservada en roca'],2],
['¿Qué estudian los paleontólogos?',['Fósiles','Computadoras','Automóviles'],0]],

['🌊','Ciclo del agua',
'El agua circula mediante evaporación, condensación y precipitación.',
'naturaleza',
['¿Cómo se llama el paso de agua líquida a vapor?',['Condensación','Evaporación','Congelación'],1],
['¿Qué proceso ocurre cuando cae lluvia?',['Evaporación','Fusión','Precipitación'],2]],

['🏺','Pueblos originarios',
'Los pueblos originarios poseen culturas, historias, lenguas y conocimientos diversos que debemos respetar.',
'historia',
['¿Cómo debemos tratar sus culturas?',['Con respeto','Con rechazo','Con indiferencia'],0],
['¿Qué ayuda a conocer sus historias?',['Solo juguetes','Relatos, testimonios y objetos','Solo mapas actuales'],1]],

['🗺️','Los mapas',
'Los mapas representan lugares y permiten orientarnos mediante símbolos y puntos cardinales.',
'geografia',
['¿Cuáles son los puntos cardinales?',['Arriba y abajo','Izquierda y derecha','Norte, sur, este y oeste'],2],
['¿Qué instrumento ayuda a orientarnos?',['Brújula','Termómetro','Balanza'],0]]

],

4: [

['🦅','Clasificación de animales',
'Los vertebrados tienen columna vertebral. Los invertebrados carecen de ella.',
'animales',
['¿Cuál es invertebrado?',['Perro','Mariposa','Águila'],1],
['¿Qué comparten peces y aves?',['Plumas','Vuelo','Columna vertebral'],2]],

['🍃','La fotosíntesis',
'Las plantas utilizan luz, agua y dióxido de carbono para producir azúcares.',
'plantas',
['¿Qué ocurre si una planta no recibe luz durante mucho tiempo?',['Disminuye su fotosíntesis','Crece más rápido','Produce más alimento'],0],
['¿Qué gas utiliza?',['Helio','Dióxido de carbono','Hidrógeno'],1]],

['🫁','Sistema respiratorio',
'El sistema respiratorio incorpora oxígeno y elimina dióxido de carbono.',
'cuerpo',
['¿Por qué respiramos más rápido al correr?',['No necesitamos aire','Los pulmones se detienen','Aumenta la demanda de oxígeno'],2],
['¿Qué órganos realizan el intercambio gaseoso?',['Pulmones','Riñones','Estómago'],0]],

['📦','Prismas y pirámides',
'Los prismas poseen dos bases iguales y paralelas. Las pirámides tienen una base y caras laterales triangulares.',
'geometria',
['¿Cuántas bases tiene un prisma?',['Una','Dos','Tres'],1],
['¿Qué forma tienen las caras laterales de una pirámide?',['Círculos','Óvalos','Triángulos'],2]],

['🌍','Movimientos de la Tierra',
'La rotación produce el día y la noche. La traslación es el movimiento alrededor del Sol.',
'tierra',
['¿Qué movimiento explica el día y la noche?',['Rotación','Traslación','Evaporación'],0],
['¿Cuánto dura aproximadamente una traslación?',['24 horas','365 días','30 días'],1]],

['🦕','Era de los dinosaurios',
'Los dinosaurios aparecieron durante la era Mesozoica, que comprende el Triásico, Jurásico y Cretácico.',
'dinosaurios',
['¿En qué era aparecieron?',['Cenozoica','Paleozoica','Mesozoica'],2],
['¿Cuál es un período de esa era?',['Jurásico','Edad Media','Neolítico'],0]],

['🌋','Los volcanes',
'Los volcanes permiten la salida de materiales del interior de la Tierra.',
'volcan',
['¿Cómo se llama el magma al llegar a la superficie?',['Vapor','Lava','Granizo'],1],
['¿Qué puede expulsar un volcán?',['Solo agua','Solo hielo','Gases, cenizas y lava'],2]],

['🇦🇷','Revolución de Mayo',
'La Revolución de Mayo de 1810 inició un proceso de transformación política en el Río de la Plata.',
'historia',
['¿En qué año ocurrió?',['1810','1816','1853'],0],
['¿Qué institución se formó el 25 de mayo?',['Congreso de Tucumán','Primera Junta','Corte Suprema'],1]],

['🗺️','Relieve argentino',
'Argentina posee montañas, llanuras y mesetas.',
'geografia',
['¿Dónde está la cordillera de los Andes?',['Este','Océano','Oeste'],2],
['¿Qué relieve caracteriza gran parte de la región pampeana?',['Llanura','Cordillera','Volcán'],0]]

],

5: [

['🦊','Cadenas alimentarias',
'Las cadenas alimentarias representan relaciones de alimentación entre productores y consumidores.',
'animales',
['Si disminuyen las plantas, ¿qué puede ocurrir?',['Aumenta siempre el alimento','Disminuye el alimento de los herbívoros','Nada cambia'],1],
['¿Cuál es una cadena alimentaria posible?',['Zorro, pasto, conejo','Conejo, pasto, zorro','Pasto, conejo, zorro'],2]],

['🔬','Célula vegetal',
'Las células vegetales poseen pared celular y muchas contienen cloroplastos.',
'celula',
['¿Qué estructura participa en la fotosíntesis?',['Cloroplasto','Núcleo','Membrana'],0],
['¿Qué estructura aporta soporte y rigidez?',['Citoplasma','Pared celular','Núcleo'],1]],

['🫀','Sistema circulatorio',
'El corazón impulsa la sangre, que transporta oxígeno y nutrientes por el organismo.',
'cuerpo',
['¿Por qué aumenta el ritmo cardíaco durante el ejercicio?',['Para detener la circulación','Para disminuir el oxígeno','Para aumentar el aporte de sangre a los tejidos'],2],
['¿Qué vasos llevan sangre desde el corazón?',['Arterias','Venas','Bronquios'],0]],

['📏','Área y volumen',
'El área mide superficies y el volumen mide el espacio ocupado por un cuerpo.',
'geometria',
['¿Cuál es el volumen de un cubo de 3 cm de lado?',['9 cm³','27 cm³','12 cm³'],1],
['¿Cuál es el área de un rectángulo de 5 por 4 cm?',['9 cm²','18 cm²','20 cm²'],2]],

['🪐','Sistema solar',
'El sistema solar está formado por el Sol y los cuerpos que orbitan a su alrededor.',
'planetas',
['¿Cuál es el planeta más grande?',['Júpiter','Mercurio','Marte'],0],
['¿Qué fuerza mantiene los planetas en órbita?',['Electricidad','Gravedad','Magnetismo terrestre'],1]],

['☄️','Extinción de dinosaurios',
'El impacto de un asteroide produjo alteraciones ambientales y contribuyó a la extinción de los dinosaurios no avianos.',
'dinosaurios',
['¿Cómo pudo afectar el polvo atmosférico a las plantas?',['Aumentando su crecimiento','Transformándolas en animales','Reduciendo la luz disponible'],2],
['¿Qué evidencia apoya la hipótesis del impacto?',['Cráter de Chicxulub','Ciudades modernas','Glaciares actuales'],0]],

['🌎','Capas de la Tierra',
'La Tierra está formada por corteza, manto y núcleo.',
'tierra',
['¿Cuál es la capa más externa?',['Núcleo','Corteza','Manto'],1],
['¿Cuál es el orden desde el exterior hacia el interior?',['Núcleo, corteza, manto','Manto, núcleo, corteza','Corteza, manto, núcleo'],2]],

['🏛️','Independencia argentina',
'La independencia argentina fue declarada el 9 de julio de 1816 en Tucumán.',
'historia',
['¿Qué buscaba la declaración de independencia?',['Romper la dependencia política con la Corona española','Crear una colonia','Eliminar las provincias'],0],
['¿Dónde se declaró la independencia?',['Córdoba','Tucumán','Mendoza'],1]],

['🌎','América',
'América presenta una gran diversidad de paisajes, climas, culturas y recursos naturales.',
'geografia',
['¿Qué factor influye en las diferencias climáticas?',['Nombre de los países','Cantidad de banderas','Latitud y altitud'],2],
['¿Qué cordillera recorre el oeste de América del Sur?',['Andes','Alpes','Himalaya'],0]]

],

6: [

['🌿','Los ecosistemas',
'Los ecosistemas incluyen seres vivos y componentes no vivos que interactúan entre sí.',
'animales',
['Una sequía prolongada puede provocar:',['Beneficios para todos los organismos','Disminución de productores y consumidores','Ningún cambio'],1],
['¿Qué acción ayuda a conservar un ecosistema?',['Contaminar los ríos','Eliminar la vegetación nativa','Proteger los hábitats'],2],
'Formulá una hipótesis sobre cómo afectaría una sequía a un ecosistema de Tucumán. Proponé una medida de conservación.'],

['🧬','Célula animal y vegetal',
'Las células animales y vegetales comparten estructuras, pero las vegetales poseen pared celular y muchas tienen cloroplastos.',
'celula',
['Una célula con pared celular y cloroplastos probablemente es:',['Vegetal','Animal','Un virus'],0],
['¿Qué estructura comparten las células animales y vegetales?',['Cloroplasto','Membrana plasmática','Pared celular'],1],
'Compará una célula animal y una vegetal. Explicá cómo sus estructuras se relacionan con sus funciones.'],

['🧠','Sistemas del cuerpo humano',
'Los sistemas del cuerpo trabajan coordinadamente para mantener la vida.',
'cuerpo',
['¿Qué sistemas cooperan directamente para transportar oxígeno?',['Digestivo y óseo','Urinario y tegumentario','Respiratorio y circulatorio'],2],
['¿Qué sistema coordina muchas respuestas rápidas del organismo?',['Nervioso','Digestivo','Óseo'],0],
'Explicá qué sistemas intervienen cuando una persona realiza actividad física y cómo se relacionan.'],

['📐','Geometría tridimensional',
'Los cuerpos tridimensionales poseen largo, ancho y altura. Podemos calcular su volumen y superficie.',
'geometria',
['Una caja mide 10, 5 y 4 cm. ¿Cuál es su volumen?',['19 cm³','200 cm³','100 cm³'],1],
['Si duplicamos el lado de un cubo, su volumen:',['Se duplica','Se cuadruplica','Se multiplica por ocho'],2],
'Diseñá un recipiente de 120 cm³ y justificá sus dimensiones.'],

['🌌','El universo',
'El universo comprende espacio, tiempo, materia y energía. Contiene galaxias, estrellas y sistemas planetarios.',
'planetas',
['¿Cuál es el orden de menor a mayor escala?',['Tierra, sistema solar, galaxia','Galaxia, Tierra, sistema solar','Sistema solar, galaxia, Tierra'],0],
['¿Qué mide un año luz?',['Tiempo','Distancia','Temperatura'],1],
'Explicá por qué observar una estrella distante significa observar su pasado.'],

['🦴','Evolución de los seres vivos',
'Las poblaciones cambian a lo largo de generaciones. La selección natural es un mecanismo de evolución.',
'dinosaurios',
['¿Sobre qué actúa la selección natural?',['Deseos','Cambios voluntarios','Variaciones heredables'],2],
['¿Qué aporta evidencia de evolución?',['Fósiles y comparaciones genéticas','Opiniones sin evidencia','Relatos imaginarios'],0],
'Explicá cómo un cambio ambiental podría favorecer características heredables de una población.'],

['🌋','Placas tectónicas',
'Las placas se desplazan y su interacción puede producir terremotos, volcanes y montañas.',
'volcan',
['¿Qué puede ocurrir cuando convergen dos placas?',['Desaparece la gravedad','Formación de montañas o actividad sísmica','Se detiene la rotación'],1],
['¿Qué medida reduce el riesgo sísmico?',['Acercarse a ventanas','Usar ascensores','Aplicar protocolos de seguridad y construir adecuadamente'],2],
'Elaborá una propuesta de prevención de riesgos sísmicos para tu escuela.'],

['📜','Organización nacional',
'La Constitución Nacional de 1853 fue fundamental en la organización del Estado argentino.',
'historia',
['¿Cuál es una función de la Constitución?',['Establecer derechos y organizar el Estado','Eliminar derechos','Reemplazar todas las instituciones'],0],
['¿Por qué es importante la división de poderes?',['Concentrar autoridad','Limitar abusos de poder','Eliminar leyes'],1],
'Proponé tres normas para una convivencia democrática en la escuela y justificá su importancia.'],

['🌍','Continentes y océanos',
'Los continentes y océanos están interconectados por procesos naturales y actividades humanas.',
'geografia',
['¿Cómo influyen las corrientes oceánicas?',['No producen efectos','Cambian límites políticos','Modifican condiciones climáticas'],2],
['¿Qué actividad puede afectar ecosistemas marinos distantes?',['Contaminación de ríos y océanos','Lectura de libros','Observación de mapas'],0],
'Investigá cómo los residuos de los ríos afectan los océanos y proponé una solución local.']

]

};

// ==========================================
// ORGANIZACION DE CONTENIDOS
// ==========================================

// Ajustes científicos de contenido coherentes con los modelos.
datos[1][5][2] = "Los grandes dinosaurios no avianos vivieron hace millones de años. Las aves actuales pertenecen al linaje de los dinosaurios.";
datos[2][2][2] = "Los cinco sentidos clásicos son la vista, el oído, el olfato, el gusto y el tacto. Nos permiten conocer nuestro entorno.";
datos[4][4][2] = "La rotación produce el día y la noche; la traslación es el movimiento alrededor del Sol. La inclinación del eje terrestre y la traslación explican las estaciones.";
datos[5][6][2] = "La Tierra tiene corteza, manto, núcleo externo líquido y núcleo interno sólido.";
datos[6][4][2] = "El universo incluye todas las galaxias, estrellas, planetas, materia, energía, espacio y tiempo. La Vía Láctea es una galaxia dentro de él.";
const ciencia = window.EXPLORA_CIENCIA || {};
const contenidos = Object.fromEntries(
    Object.entries(datos).map(([grado, filas]) => [
        grado,
        filas.map(([icono,titulo,texto,modelo,p1,p2,desafio],i) => ({
            icono,
            titulo,
            texto,
            modelo,
            preguntas: [p1,p2,ciencia[grado+"-"+i]?.pregunta].filter(Boolean),
            desafio
        }))
    ])
);

const $ = id => document.getElementById(id);

// ==========================================
// GUARDADO DEL PROGRESO
// ==========================================

let progreso = {};
let progresoAnterior = {};
try { progresoAnterior = JSON.parse(localStorage.getItem("explora3d-progreso") || "{}") || {}; } catch(e) {}

try {
    progreso = JSON.parse(
        localStorage.getItem("explora3d-progreso-v3") || "{}"
    ) || {};
} catch (error) {
    progreso = {};
}

function guardarProgreso() {

    try {
        localStorage.setItem(
            "explora3d-progreso-v3",
            JSON.stringify(progreso)
        );
    } catch (error) {
        console.warn(error);
    }
}

// ==========================================
// CORRECCION DE EMOJIS EN EL AUDIO
// ==========================================

const nombresEmojis = {
    "🔺": "Triángulo",
    "🟦": "Cuadrado",
    "🔴": "Círculo",
    "🐈": "Gato",
    "🐕": "Perro",
    "🦕": "Dinosaurio"
};

function limpiarAudio(texto) {

    return texto.replace(
        /[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D]/gu,
        ""
    ).trim();
}

function leerOpcion(opcion) {

    return limpiarAudio(opcion) ||
        nombresEmojis[opcion] ||
        opcion;
}

// ==========================================
// AUDIO EDUCATIVO - MICROSOFT SABINA
// ==========================================

function detenerAudio() {
    window.ExploraNarrador?.detener?.();

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
}

function hablar(texto) {
    window.ExploraNarrador?.detener?.();

    if (!("speechSynthesis" in window)) {
        alert("Este navegador no admite audio.");
        return;
    }

    const sintetizador = window.speechSynthesis;

    sintetizador.cancel();

    const voces = sintetizador.getVoices();

    const voz =
        voces.find(v =>
            v.name.includes("Microsoft Sabina")
        ) ||
        voces.find(v =>
            v.localService && v.lang.startsWith("es")
        ) ||
        voces.find(v =>
            v.lang.startsWith("es")
        );

    mensajeAudio = new SpeechSynthesisUtterance(
        limpiarAudio(texto)
    );

    if (voz) {
        mensajeAudio.voice = voz;
        mensajeAudio.lang = voz.lang;
    } else {
        mensajeAudio.lang = "es-MX";
    }

    mensajeAudio.volume = 1;
    mensajeAudio.rate = gradoActual <= 2 ? 0.8 : 0.9;
    mensajeAudio.pitch = 1;

    mensajeAudio.onerror = function(evento) {

        if (
            evento.error !== "canceled" &&
            evento.error !== "interrupted"
        ) {
            alert("Error de audio: " + evento.error);
        }
    };

    sintetizador.speak(mensajeAudio);
}

if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
}

function tema() {
    return contenidos[gradoActual][temaActual];
}

function escucharTexto() {
    const actividad = tema();
    if (window.ExploraNarrador) {
        window.ExploraNarrador.explicar(gradoActual, temaActual, actividad.texto);
        return;
    }
    hablar(actividad.texto);
}

// ==========================================
// SELECCIONAR GRADO
// ==========================================

function seleccionarGrado(grado) {

    detenerAudio();

    gradoActual = grado;

    $("inicio").hidden = true;
    $("actividad").hidden = true;
    $("contenidos").hidden = false;

    $("titulo-grado").textContent =
        grado + ".º Grado - Elegí tu aventura";

    $("temas").innerHTML = contenidos[grado].map(
        (t,i) => `

        <button class="tema"
            onclick="abrirActividad(${i})">

            <span>${t.icono}</span>

            <h3>${t.titulo}</h3>

            <p>
                ${
                    typeof progreso[grado+"-"+i] === "number"
                    ? "⭐ " + progreso[grado+"-"+i] + "/"+t.preguntas.length+" puntos"
                    : typeof progresoAnterior[grado+"-"+i] === "number" ? "⭐ Anterior: "+progresoAnterior[grado+"-"+i]+"/2 puntos" : "Explorar contenido"
                }
            </p>

        </button>

        `
    ).join("");

    window.scrollTo(0,0);
}

// ==========================================
// ABRIR ACTIVIDAD
// ==========================================

function abrirActividad(indice) {

    detenerAudio();

    temaActual = indice;

    const t = tema();

    $("contenidos").hidden = true;
    $("actividad").hidden = false;

    $("titulo-actividad").textContent = t.titulo;

    $("contenido-actividad").innerHTML = `

        <div style="font-size:90px">
            ${t.icono}
        </div>

        <h2>¡Vamos a aprender!</h2>

        <p>${t.texto}</p>

        <button class="boton-ar"
            onclick="escucharTexto()">
            🔊 Escuchar explicación
        </button>

        <button class="boton-ar"
            style="background:#B91C1C"
            onclick="detenerAudio()">
            ⏹ Detener audio
        </button>

        <button class="boton-ar"
            onclick="abrirRealidadAumentada()">
            📷 Realidad aumentada
        </button>

        <button class="boton-ar"
            onclick="mostrarDesafio()">
            🎮 Desafío educativo
        </button>

        <div id="desafio"></div>

    `;

    window.scrollTo(0,0);
}

// ==========================================
// REALIDAD AUMENTADA
// ==========================================

function abrirRealidadAumentada() {

    detenerAudio();

    const actividad = contenidos[gradoActual][temaActual];

    const parametros = new URLSearchParams({
        modelo: actividad.modelo,
        titulo: actividad.titulo,
        grado: gradoActual,
        tema: temaActual
    });

  window.location.href = "visor.html?v=12&" + parametros.toString();  
}

// ==========================================
// INICIAR DESAFIO
// ==========================================

function mostrarDesafio() {

    detenerAudio();

    preguntaActual = 0;
    puntaje = 0;
    respondida = false;

    mostrarPregunta();
}

// ==========================================
// MOSTRAR PREGUNTAS
// ==========================================

function mostrarPregunta() {

    respondida = false;

    const p = tema().preguntas[preguntaActual];

    const niveles = [
        "",
        "Reconocer",
        "Identificar",
        "Comprender",
        "Aplicar",
        "Analizar",
        "Evaluar y crear"
    ];

    $("desafio").innerHTML = `

        <hr style="margin:30px 0">

        <h2>🎮 Desafío del explorador</h2>

        <p>
            ${gradoActual}.º grado -
            ${niveles[gradoActual]}
        </p>

        <p>Pregunta ${preguntaActual+1} de ${tema().preguntas.length}</p>

        <p>⭐ Puntaje: ${puntaje}</p>

        <h3>${p[0]}</h3>

        <button class="boton-ar"
            onclick="escucharPregunta()">
            🔊 Escuchar pregunta
        </button>

        ${
            p[1].map((opcion,i) => `

                <button
                    id="opcion-${i}"
                    class="boton-ar"
                    style="
                        display:block;
                        width:95%;
                        margin:12px auto;
                        background:#153B65;
                        font-size:${gradoActual<=2?23:17}px;
                    "
                    onclick="verificarRespuesta(${i})">

                    ${opcion}

                </button>

            `).join("")
        }

        <div id="resultado"
            role="status"
            style="
                font-size:20px;
                font-weight:bold;
                margin:20px;
            ">
        </div>

        <div id="siguiente"></div>

    `;

    $("desafio").scrollIntoView({
        block:"start"
    });
}

// ==========================================
// ESCUCHAR PREGUNTAS SIN REPETIR EMOJIS
// ==========================================

function escucharPregunta() {

    const p = tema().preguntas[preguntaActual];

    let texto = p[0] + ". ";

    p[1].forEach((opcion,indice) => {

        texto +=
            "Opción " + (indice+1) +
            ". " + leerOpcion(opcion) + ". ";
    });

    hablar(texto);
}

// ==========================================
// CORREGIR RESPUESTAS
// ==========================================

function verificarRespuesta(indice) {

    if (respondida) return;

    respondida = true;

    detenerAudio();

    const p = tema().preguntas[preguntaActual];

    const correcta = p[2];

    p[1].forEach((opcion,i) => {

        const boton = $("opcion-"+i);

        boton.disabled = true;

        boton.style.background =
            i === correcta
            ? "#2E7D32"
            : i === indice
            ? "#B91C1C"
            : "#64748B";
    });

    const resultado = $("resultado");

    if (indice === correcta) {

        puntaje++;

        resultado.style.color = "#2E7D32";

        resultado.textContent =
            "⭐ ¡Excelente! Respuesta correcta.";

        if (gradoActual <= 2) {
            hablar("¡Excelente! Respuesta correcta.");
        }

    } else {

        resultado.style.color = "#B91C1C";

        resultado.textContent =
            "La respuesta correcta es: " +
            p[1][correcta];

        if (gradoActual <= 2) {

            hablar(
                "Sigamos aprendiendo. La respuesta correcta es " +
                leerOpcion(p[1][correcta])
            );
        }
    }

    $("siguiente").innerHTML = `

        <button class="boton-ar"
            onclick="siguientePregunta()">
            Continuar ➜
        </button>

    `;
}

// ==========================================
// SIGUIENTE PREGUNTA
// ==========================================

function siguientePregunta() {

    detenerAudio();

    if (!respondida) return;

    preguntaActual++;

    if (preguntaActual < tema().preguntas.length) {

        mostrarPregunta();

    } else {

        finalizarDesafio();
    }
}

// ==========================================
// RESULTADOS Y PUNTAJES
// ==========================================

function finalizarDesafio() {

    const clave = gradoActual+"-"+temaActual;

    const total = tema().preguntas.length;

    const porcentaje = Math.round(
        puntaje/total*100
    );

    progreso[clave] = Math.max(
        progreso[clave] || 0,
        puntaje
    );

    guardarProgreso();

    const mensaje =
        porcentaje === 100
        ? "¡Excelente trabajo!"
        : porcentaje >= 50
        ? "¡Muy bien! Seguí practicando."
        : "¡Cada intento es una oportunidad para aprender!";

    let extra = "";

    if (gradoActual >= 5) {

        extra = `

            <hr>

            <h2>🧠 Desafío de pensamiento crítico</h2>

            <p>
                ${
                    tema().desafio ||
                    "Explicá lo aprendido, relacioná dos conceptos y proponé un ejemplo de la vida cotidiana."
                }
            </p>

            <textarea
                id="reflexion"
                rows="5"
                placeholder="Escribí tu explicación..."
                style="
                    width:100%;
                    box-sizing:border-box;
                    padding:15px;
                    border:2px solid #153B65;
                    border-radius:12px;
                    font:inherit;
                ">
            </textarea>

            <p>
                Esta actividad debe ser revisada
                por el docente.
            </p>

            <button class="boton-ar"
                onclick="guardarReflexion()">
                💾 Guardar reflexión
            </button>

            <p id="estado-reflexion"
                role="status">
            </p>

        `;
    }

    $("desafio").innerHTML = `

        <div style="font-size:70px">
            ${porcentaje===100?"🏆":"🌟"}
        </div>

        <h2>${mensaje}</h2>

        <p>
            Respuestas correctas:
            ${puntaje} de ${total}
        </p>

        <h2>${porcentaje}%</h2>

        <div style="
            background:#DCE6F1;
            border-radius:20px;
            height:25px;
            overflow:hidden;
            margin:20px auto;
            max-width:500px;
        ">

            <div style="
                background:#2E7D32;
                width:${porcentaje}%;
                height:100%;
            ">
            </div>

        </div>

        ${extra}

        <button class="boton-ar"
            onclick="mostrarDesafio()">
            🔄 Volver a intentar
        </button>

        <button class="boton-ar"
            onclick="volverTemas()">
            📚 Explorar otro tema
        </button>

    `;

    if ($("reflexion")) {

        try {

            $("reflexion").value =
                localStorage.getItem(
                    "explora3d-reflexion-"+clave
                ) || "";

        } catch (error) {
            console.warn(error);
        }
    }
}

// ==========================================
// GUARDAR REFLEXIONES
// ==========================================

function guardarReflexion() {

    const texto = $("reflexion").value.trim();

    const estado = $("estado-reflexion");

    if (!texto) {

        estado.textContent =
            "Escribí tu reflexión antes de guardar.";

        return;
    }

    try {

        localStorage.setItem(
            "explora3d-reflexion-"+
            gradoActual+"-"+temaActual,
            texto
        );

        estado.style.color = "#2E7D32";

        estado.textContent =
            "✓ Reflexión guardada en este dispositivo.";

    } catch (error) {

        estado.textContent =
            "No se pudo guardar la reflexión.";
    }
}

// ==========================================
// NAVEGACION
// ==========================================

function volverInicio() {

    detenerAudio();

    $("inicio").hidden = false;
    $("contenidos").hidden = true;
    $("actividad").hidden = true;

    window.scrollTo(0,0);
}

function volverTemas() {

    detenerAudio();

    seleccionarGrado(gradoActual);
}

// ==========================================
// FIN DEL ARCHIVO APP.JS
// ==========================================
