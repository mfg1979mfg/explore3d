/* Explicaciones orales de Explora 3D Pro. Se mantienen independientes de las notas visuales. */
(() => {
"use strict";
const GUIONES = {
  "1": [
    "¿Tenés una mascota en casa? Los perros y los gatos necesitan agua, alimento, un lugar seguro y cariño. Mirá al perro: tiene patas, orejas, hocico y cola. ¿Qué podés hacer para cuidar a un animal?",
    "¡Mirá esta plantita! ¿Sabés cómo toma agua? Sus raíces absorben agua del suelo. El tallo la sostiene y las hojas reciben luz del Sol. Buscá la raíz, el tallo y las hojas.",
    "¿Jugamos a conocer nuestro cuerpo? Con la cabeza podemos mirar y escuchar. Con las manos agarramos cosas y con las piernas caminamos y saltamos. El tronco une varias partes. ¡Señalá tu cabeza, tus manos y tus pies!",
    "¿Ves figuras geométricas a tu alrededor? Un círculo es redondo, como una moneda. Un cuadrado tiene cuatro lados iguales y cuatro esquinas rectas. Un triángulo tiene tres lados. ¿Encontrás alguna de esas figuras en el aula?",
    "¿Qué ilumina el cielo durante el día? ¡El Sol! Es una estrella que nos da luz y calor. Su energía ayuda a crecer a las plantas. ¿Qué te gusta hacer en un día soleado?",
    "¡Viajemos a la época de los dinosaurios! Había dinosaurios de muchas formas. Los de cuello largo, llamados saurópodos, comían plantas. Mirá sus patas y su cola. ¿Cómo creés que caminaban?",
    "¿Escuchaste las gotas de lluvia en el techo? Las gotas crecen dentro de las nubes. Cuando son lo bastante grandes, caen. La lluvia moja la tierra y ayuda a las plantas a crecer. ¿Qué usás para protegerte cuando llueve?",
    "¿Qué lugares conocés de tu barrio? En la escuela aprendemos, en la plaza jugamos y en casa compartimos. Todos podemos cuidar estos espacios. ¿Qué lugares reconocés cerca de tu casa?",
    "¡Este es nuestro planeta, la Tierra! Tiene océanos, continentes, aire y muchísimos seres vivos. Nosotros también formamos parte de la naturaleza. ¿Cómo podemos cuidar nuestro planeta todos los días?"
  ],
  "2": [
    "¿Cómo vive un león en la naturaleza? Es un animal salvaje. Sus patas lo ayudan a moverse y sus dientes están adaptados para comer carne. Necesita espacio, agua y alimento. ¿Por qué es importante proteger su ambiente?",
    "¿Para qué sirve cada parte de una planta? La raíz absorbe agua y minerales. El tallo transporta sustancias y las hojas fabrican alimento con la luz. Las flores participan en la reproducción y los frutos protegen semillas. ¿Podés reconocer esas partes?",
    "¿Qué sentidos usás al comer una fruta? Vemos con los ojos, oímos con los oídos, olemos con la nariz, sentimos sabores con la lengua y percibimos el contacto y la temperatura con la piel. ¿Qué sentidos te ayudan a reconocer una naranja?",
    "¿Una pelota y un dado tienen la misma forma? No. El dado se parece a un cubo, con seis caras cuadradas. La pelota se parece a una esfera. Una lata tiene forma de cilindro, con dos bases circulares. ¿Cuáles de estos cuerpos pueden rodar?",
    "¿La Luna tiene luz propia? No, la vemos porque refleja la luz del Sol. Mientras se mueve alrededor de la Tierra, cambia la porción iluminada que vemos. Esas formas son las fases de la Luna. ¿Qué forma tenía la Luna la última vez que la viste?",
    "¿Todos los dinosaurios comían lo mismo? Algunos eran herbívoros y comían plantas. Otros eran carnívoros y comían animales. Sus dientes, cuellos y garras se relacionaban con su modo de vida. ¿Qué alimento buscaría uno de cuello largo?",
    "¿Qué pasa con un cubito fuera de la heladera? Se derrite. El agua sólida es hielo. Cuando se derrite, se vuelve líquida. Si pasa a estado gaseoso, es vapor de agua, generalmente invisible. ¿Qué cambios de estado conocés?",
    "¿Cómo eran las escuelas hace muchos años? Los útiles, los pupitres y las formas de enseñar fueron cambiando. Pero la escuela sigue siendo un lugar para reunirse y aprender. Observá los objetos. ¿Qué diferencias encontrás con tu escuela?",
    "¿Qué ves cuando mirás un paisaje? Las montañas, los ríos y las llanuras son elementos naturales. Los caminos, los puentes y las casas fueron construidos por personas. Describí un paisaje que conozcas de Tucumán."
  ],
  "3": [
    "¿Qué necesita un pez para vivir? Su hábitat es el lugar donde encuentra alimento, agua y condiciones adecuadas. En una laguna viven peces y otros animales, además de plantas. Si el ambiente cambia, sus habitantes pueden verse afectados. ¿Cómo podemos proteger una laguna?",
    "¿Cómo nace una planta de una semilla? Si las condiciones son adecuadas, germina. Aparece la raíz, luego el tallo y las hojas. En muchas plantas las flores permiten formar nuevas semillas y continuar el ciclo. ¿Qué necesita una semilla para germinar?",
    "¿Sentís los huesos de tu muñeca? El esqueleto sostiene el cuerpo. El cráneo protege el cerebro y las costillas protegen el corazón y los pulmones. Huesos, músculos y articulaciones trabajan juntos cuando nos movemos. Ubicá el cráneo y la columna vertebral.",
    "¿Cuántas caras tiene un cubo? Tiene seis caras planas, doce aristas donde se encuentran las caras y ocho vértices donde se unen las aristas. Girá el modelo y contá las caras. ¿Coincide tu resultado?",
    "¡Hagamos un viaje por el sistema solar! Ocho planetas giran alrededor del Sol: Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano y Neptuno. Júpiter es el mayor y Saturno se destaca por sus anillos. Buscá la Tierra. ¿Qué planeta está más cerca del Sol?",
    "¿Una huella puede convertirse en un fósil? Sí. Los fósiles son restos o huellas de seres vivos antiguos conservados en materiales como las rocas. Los paleontólogos los estudian para conocer la vida del pasado. Observá el amonite. ¿Qué te llama la atención de su concha?",
    "¿Adónde va el agua de un charco cuando se seca? Parte se evapora gracias al calor. Al enfriarse, el vapor forma pequeñas gotas en las nubes. Después puede caer como lluvia y volver al suelo, a ríos o al mar. ¿Podés seguir el recorrido del agua en este modelo?",
    "¿Qué podemos aprender de una vasija antigua? Los pueblos originarios tienen diversas culturas, lenguas e historias, y muchos siguen presentes en Argentina. Los objetos y relatos permiten conocer sus saberes y costumbres con respeto. ¿Qué información puede guardar una vasija?",
    "¿Cómo hacemos para orientarnos en un mapa? Un planisferio muestra continentes y océanos. Los colores, símbolos y referencias nos ayudan a interpretarlo. Los puntos cardinales son norte, sur, este y oeste. Buscá Argentina. ¿En qué parte de América está?"
  ],
  "4": [
    "¿Qué tienen en común un perro y un pez? Ambos son vertebrados porque tienen columna vertebral. Las mariposas y los caracoles son invertebrados: no la poseen. Dentro de ambos grupos existe una gran diversidad. Clasificá tres animales que conozcas.",
    "¿Cómo fabrica alimento una planta? Durante la fotosíntesis, la clorofila capta energía luminosa. Con agua y dióxido de carbono, la planta produce azúcares y libera oxígeno. Esos azúcares le sirven para crecer y obtener energía. ¿Qué pasaría si una planta no recibiera luz durante muchos días?",
    "¿Qué recorrido hace el aire que respiramos? Entra por la nariz o la boca y pasa por la tráquea y los bronquios hasta los alvéolos. Allí el oxígeno pasa a la sangre y el dióxido de carbono sale de ella. El diafragma ayuda a respirar. ¿Por qué respiramos más rápido al correr?",
    "¿Cómo distinguimos un prisma de una pirámide? Un prisma tiene dos bases iguales y paralelas. Una pirámide tiene una base y caras laterales triangulares que se unen en un vértice. Las bases pueden tener distintas formas. Girá los cuerpos. ¿Qué diferencias encontrás?",
    "¿Por qué tenemos días, noches y estaciones? La Tierra gira sobre su eje: eso se llama rotación y produce el día y la noche. Su traslación alrededor del Sol tarda un año. Junto con la inclinación del eje, explica las estaciones. ¿Por qué el verano de Argentina coincide con el invierno del norte?",
    "¿Vivieron todos los dinosaurios al mismo tiempo? No. La era Mesozoica incluye el Triásico, el Jurásico y el Cretácico. Los dinosaurios aparecieron y se diversificaron durante esa era. Sus fósiles ayudan a conocer cuándo y dónde vivieron. ¿Qué pistas buscaría un paleontólogo?",
    "¿Qué diferencia hay entre el magma y la lava? La roca fundida que está bajo la superficie se llama magma. Cuando sale, se llama lava. Los volcanes también pueden liberar gases y cenizas. Buscá el cráter y el conducto. ¿Por dónde salen los materiales?",
    "¿Qué recordamos cada veinticinco de mayo? En mayo de mil ochocientos diez, el Cabildo de Buenos Aires fue escenario de decisiones políticas importantes. El día veinticinco se formó la Primera Junta, iniciando cambios que condujeron a la independencia. ¿Por qué se recuerda ese acontecimiento en la escuela?",
    "¿Cómo es el relieve de nuestro país? Al oeste está la cordillera de los Andes. También encontramos extensas llanuras y mesetas. El relieve influye en los ríos, el clima y las actividades humanas. ¿Qué montañas y llanuras reconocés en Tucumán?"
  ],
  "5": [
    "¿Qué pasaría si desaparecieran muchas plantas de un ecosistema? Las plantas son productores. El conejo puede alimentarse de ellas y el zorro, del conejo. Los descomponedores reciclan nutrientes. Las flechas muestran la transferencia de materia y energía. ¿Cómo afectaría esa desaparición a los consumidores?",
    "¿Qué estructuras ayudan a funcionar a una célula vegetal? La membrana regula intercambios, la pared celular da soporte y la vacuola almacena agua. Los cloroplastos realizan fotosíntesis; el núcleo contiene información genética y las mitocondrias ayudan a obtener energía utilizable. ¿Cuál de estas estructuras participa en la fotosíntesis?",
    "¿Sabés qué está pasando dentro de tu pecho? ¡Tu corazón está latiendo! ¿Te animás a seguir el recorrido de la sangre? ¡Vamos! Las aurículas reciben la sangre y los ventrículos la impulsan. Del lado derecho viaja a los pulmones, donde recibe oxígeno. Después vuelve al lado izquierdo y sale por la aorta hacia todo el cuerpo. Ahora observá el corazón. ¿Podés encontrar sus cuatro cavidades?",
    "¿En qué se diferencian el área y el volumen? El área mide una superficie. Un rectángulo de cinco por cuatro centímetros tiene veinte centímetros cuadrados. El volumen mide espacio tridimensional: una caja de tres por tres por tres tiene veintisiete centímetros cúbicos. ¿Cómo calcularías el volumen de una caja de tu casa?",
    "¿Qué más hay en el sistema solar además de los planetas? También hay satélites, asteroides y cometas. Los cuatro planetas interiores son rocosos. Entre los exteriores hay gigantes gaseosos y gigantes helados. La gravedad mantiene sus órbitas alrededor del Sol. ¿Qué diferencias observás entre Saturno y la Tierra?",
    "¿Qué sucedió hace unos sesenta y seis millones de años? Un gran asteroide impactó la Tierra. El polvo y otros materiales alteraron el clima y las cadenas alimentarias, y se extinguieron muchas especies, incluidos los dinosaurios no avianos. Las aves actuales descienden de dinosaurios. ¿Cómo puede un cambio ambiental afectar a tantas especies?",
    "¿Qué encontraríamos si pudiéramos observar el interior de la Tierra? La corteza es la capa exterior. Debajo está el manto, que es principalmente sólido pero puede deformarse lentamente. El núcleo externo es líquido y el interno, sólido. Ambos contienen principalmente hierro. Identificá las capas. ¿En cuál vivimos?",
    "¿Qué pasó en Tucumán el nueve de julio de mil ochocientos dieciséis? Representantes de varias provincias reunidos en el Congreso declararon la independencia de las Provincias Unidas. La Casa Histórica de San Miguel de Tucumán conserva la memoria de esa decisión. ¿Por qué es importante que un pueblo pueda decidir su gobierno?",
    "¿Por qué América tiene paisajes tan diferentes? Se extiende desde el norte hasta el sur y tiene montañas, selvas, desiertos y llanuras. La latitud y la altura influyen en el clima. Además, el continente reúne culturas muy diversas. Buscá los Andes. ¿Cómo cambia el paisaje hacia las llanuras?"
  ],
  "6": [
    "¿Cómo se relacionan los componentes de un ecosistema? La luz, el agua, el suelo y la temperatura influyen en los seres vivos. Los productores captan energía luminosa, los consumidores se alimentan de otros seres vivos y los descomponedores reciclan nutrientes. Si hay una sequía, ¿cómo afectaría a esa red?",
    "¿Qué tienen en común las células animales y vegetales? Son eucariotas. En sus formas típicas tienen membrana, citoplasma, núcleo y mitocondrias. Las vegetales también poseen pared celular; muchas tienen una gran vacuola central y las fotosintéticas, cloroplastos. ¿Por qué una célula de una hoja necesita cloroplastos?",
    "¿Qué sistemas trabajan juntos cuando corrés? El digestivo obtiene nutrientes, el respiratorio intercambia gases y el circulatorio transporta sustancias. El nervioso coordina respuestas y los músculos y huesos permiten moverse. ¿Cómo se relacionan la respiración, los latidos y el movimiento muscular?",
    "¿Qué ocurre con el volumen si duplicás todas las dimensiones de un cubo? Se multiplica por ocho. Multiplicamos largo, ancho y alto. Un prisma de diez por cinco por cuatro centímetros tiene doscientos centímetros cúbicos. ¿Qué medidas podría tener una caja de ciento veinte centímetros cúbicos?",
    "¿Por qué observar el cielo también es mirar al pasado? Nuestro sistema solar pertenece a la Vía Láctea, una de muchas galaxias. Un año luz es una unidad de distancia: lo que recorre la luz en un año. Cuanto más distante es un objeto, más tarda su luz en llegarnos. ¿Qué significa que una estrella está a diez años luz?",
    "¿Cómo cambian las especies a lo largo de generaciones? En las poblaciones hay variaciones heredables. En ciertos ambientes, algunas favorecen la supervivencia y la reproducción y se vuelven más frecuentes. Es la selección natural. Los fósiles y la genética aportan evidencias de la evolución. ¿Cómo podría un cambio del ambiente favorecer una característica?",
    "¿Por qué se mueven las placas tectónicas? La litosfera está dividida en placas que se desplazan lentamente. En sus límites se separan, se deslizan o convergen. La convergencia puede formar montañas y, cuando una placa desciende bajo otra, puede producir volcanismo y terremotos. ¿Cómo se relacionan las placas con el relieve de Argentina?",
    "¿Para qué sirve nuestra Constitución Nacional? Sancionada en mil ochocientos cincuenta y tres, organiza el Estado, reconoce derechos y distribuye el poder. La división de poderes limita abusos de autoridad y fortalece la democracia. ¿Qué acuerdos ayudan a respetar los derechos en tu escuela?",
    "¿Cómo se conectan los continentes y los océanos? Las corrientes oceánicas redistribuyen calor e influyen en el clima. Los ríos llevan agua y sedimentos al mar, y también pueden transportar residuos. Nuestras acciones afectan incluso ambientes lejanos. ¿Qué acción local ayudaría a proteger el agua de todos?"
  ]
};

// Fichas que necesitan una versión oral separada de la nota del recurso visual.
const FICHAS = {
 "1-5|Cuello largo":"Los saurópodos eran dinosaurios herbívoros. Su cuello largo les permitía alcanzar plantas a diferentes alturas.",
 "3-5|Amonite":"Los amonites fueron moluscos marinos con conchas, parientes antiguos de los pulpos y calamares. Muchos de sus fósiles son fáciles de reconocer por su forma enrollada.",
 "5-4|Escala":"La escala relaciona el tamaño de una representación con las dimensiones reales. Los planetas y las distancias del sistema solar son enormes y muy diferentes entre sí.",
 "6-1|Estructuras comunes":"Las células eucariotas animales y vegetales típicas comparten estructuras como la membrana plasmática, el citoplasma, los ribosomas, el núcleo y las mitocondrias."
};
let mensajeActual = null;
let narracionActual = null;
function detener() {
  if (narracionActual) {
    const audio = narracionActual;
    narracionActual = null;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  mensajeActual = null;
}
function reproduciendo() {
  return Boolean(narracionActual || window.speechSynthesis?.speaking);
}
window.addEventListener("pagehide", detener);
const emojiNombres={"🔺":"Triángulo","🟦":"Cuadrado","🔴":"Círculo","🐈":"Gato","🐕":"Perro","🦕":"Dinosaurio","🐶":"Perro","🦁":"León","🌎":"Tierra","☀️":"Sol","🌙":"Luna"};

function limpiar(texto) {
 const original=String(texto??"").trim();
 return original
   .replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D]/gu,"")
   .replace(/cm³/g,"centímetros cúbicos")
   .replace(/cm²/g,"centímetros cuadrados")
   .replace(/CO₂/g,"dióxido de carbono")
   .replace(/O₂/g,"oxígeno")
   .replace(/\s+/g," ").trim() || emojiNombres[original] || "";
}

function elegirVoz(voces) {
 const es = voces.filter(v=>/^es(?:[-_]|$)/i.test(v.lang || ""));
 const argentina=v=>/^es[-_]AR$/i.test(v.lang);
 return es.find(v=>v.localService&&argentina(v))
    || es.find(v=>v.localService&&/sabina/i.test(v.name))
    || es.find(v=>v.localService&&/^es[-_](MX|US|419|CL|CO|PE|UY)$/i.test(v.lang))
    || es.find(v=>v.localService)
    || es.find(argentina)
    || es.find(v=>/sabina/i.test(v.name))
    || es[0];
}
function obtener(grado,tema) {
 return GUIONES[String(grado)]?.[Number(tema)] || "";
}
function decir(texto,grado) {
 if(!("speechSynthesis" in window)||typeof SpeechSynthesisUtterance!=="function"){
  alert("Este navegador no dispone de lectura en voz alta.");
  return false;
 }
 texto=limpiar(texto);
 if(!texto)return false;
 detener();
 const synth=window.speechSynthesis;
 const voz=elegirVoz(synth.getVoices());
 const mensaje=new SpeechSynthesisUtterance(texto);
 if(voz)mensaje.voice=voz;
 mensaje.lang=voz?voz.lang:"es-MX";
 mensaje.volume=1;
 mensaje.rate=Number(grado)<=2?.91:Number(grado)<=4?.95:.97;
 mensaje.pitch=1.02;
 mensaje.onerror=e=>{
  if(e.error!=="canceled"&&e.error!=="interrupted")alert("No se pudo reproducir la narración. Revisá la voz del navegador.");
 };
 // Keep the object referenced while the browser speaks.
 mensajeActual=mensaje;
 synth.speak(mensaje);
 return true;
}
function explicar(grado,tema,alternativo) {
 const explicacion=obtener(grado,tema)||alternativo;
 if(!obtener(grado,tema) || typeof Audio !== "function") return decir(explicacion,grado);
 detener();
 const audio = new Audio();
 narracionActual = audio;
 audio.preload = "auto";
 audio.volume = 1;
 const finalizar=()=>{if(narracionActual===audio)narracionActual=null;};
 const respaldo=()=>{
  if(narracionActual!==audio)return;
  detener();
  decir(explicacion,grado);
 };
 audio.addEventListener("ended",finalizar,{once:true});
 audio.addEventListener("error",respaldo,{once:true});
 audio.src="audios/g"+Number(grado)+"-t"+Number(tema)+".mp3?v=12";
 try { const promesa=audio.play(); if(promesa?.catch)promesa.catch(respaldo); }
 catch(e){respaldo();}
 return true;
}
const comparable=x=>limpiar(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/^[¿¡]+/,"").trim();
function textoFicha(grado,tema,nombre,detalle){
 const n=limpiar(nombre), d=limpiar(FICHAS[grado+"-"+tema+"|"+nombre]||detalle);
 if(!n)return d;
 if(!d)return n;
 if(comparable(n)===comparable(d))return d;
 const inicio=comparable(d), encabezado=comparable(n);
 if(inicio.startsWith(encabezado+" ")||inicio.startsWith(encabezado+":"))return d;
 if(String(nombre).trim().startsWith("¿"))return n+" La respuesta es: "+d;
 return n+". "+d;
}
function ficha(grado,tema,nombre,detalle){
 return decir(textoFicha(grado,tema,nombre,detalle),grado);
}
if("speechSynthesis" in window)window.speechSynthesis.getVoices();
window.ExploraNarrador=Object.freeze({obtener,explicar,ficha,textoFicha,elegirVoz,decir,detener,reproduciendo});
})();
