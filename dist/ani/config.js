/* Personaliza aquí la experiencia. No necesitas cambiar las vistas. */
/* Museo para Ani (primer cliente, diciembre de 2026). Salas 01 y 02 personalizadas; 03 a 06 siguen con el ejemplo. */
window.MUSEUM_CONFIG = {
  id: "ani-2026",
  /* PENDIENTE: nombre del cliente. "Tu poeta" es provisional (por la canción de la sala 01). */
  sender: "Tu poeta",
  recipient: "Ani",
  initials: "A",
  couple: "Para Ani",
  date: "21 de noviembre de 2026",
  celebration: "Algo que quiero decirte",
  ticketNumber: "AN-211126-001",
  texts: {
    invitationTitle: "Hay cosas que merecen su propio museo.\nLo que siento por ti es una de ellas.",
    invitationBody: "Hoy quiero invitarte a recorrer lo que hemos vivido desde aquel 21 de noviembre y todo lo que me haces sentir.",
    welcomeTitle: "Bienvenida, {recipient}.",
    welcomeBody: "Este museo guarda algunos de mis recuerdos favoritos contigo. Puedes explorarlo a tu ritmo: cada sala tiene algo que quiero contarte.",
    welcomeSignature: "Con cariño, {sender}.",
    ticketDescription: "Una exposición dedicada a ti",
    ticketAdmission: "Admite a la persona que no sale de mis pensamientos",
    passportMessage: "Cada sala guarda un pedacito de lo que me haces sentir. Explórala para recibir su sello.",
    roomSoon: "Esta sala estará disponible pronto",
    lockedRoom: "Se abrirá cuando completes las primeras cinco salas",
    finalRoomSoon: "La sala final estará disponible pronto",
    finalRoomUnlocked: "La última sala ya puede abrirse",
    cluesComplete: "Has reunido las cinco pistas. En la sala final te espera una sorpresa adicional",
    ambientUnavailable: "El ambiente estará disponible pronto. Puedes continuar tu visita."
  },
  resources: {
    /* Canción de fondo del museo: Lindo viaje, de Tercer Cielo. Cada sala puede tener la suya ("ambientAudio"). */
    ambientAudio: "assets/ani/musica/lindo-viaje.mp3",
    /* Un ambiente instrumental suave generado en el navegador. */
    synthesizedAmbient: false,
    volume: 0.22
  },
  rooms: [
    { id: "beginning", title: "Aquí comenzó todo.", route: "beginning-room.js", pieces: ["te-vi", "tu-sonrisa", "me-gustas"] },
    { id: "moments", title: "Momentos que se quedaron.", route: "moments-room.js", piecesFrom: "momentsRoom" },
    { id: "little-things", title: "Pequeñas cosas, grandes recuerdos.", route: "little-things-room.js", piecesFrom: "littleThingsRoom" },
    { id: "you", title: "Así te veo yo.", route: "you-room.js", piecesFrom: "youRoom" },
    { id: "future", title: "Planes que sueño contigo.", route: "future-room.js", piecesFrom: "futureRoom" },
    { id: "artwork", title: "Una obra para ti.", route: "artwork-room.js", piecesFrom: "artworkRoom", requires: ["beginning", "moments", "little-things", "you", "future"] }
  ],
  /* Las pistas tienen su propio contador; no son requisitos para los sellos. */
  clueIds: ["beginning-key", "moments-camera", "little-things-flower", "you-star", "future-compass"],
  beginningRoom: {
    title: "Aquí comenzó todo",
    subtitle: "Nos conocimos el 21 de noviembre. Desde entonces, no he dejado de pensarte.",
    introduction: "Tres pequeños comienzos. Todo lo que vino después.",
    completionMessage: "Así empezó todo. Este recuerdo ya tiene un lugar en tu pasaporte.",
    /* Canción de fondo de esta sala: Tu poeta, de Alex Campos. */
    ambientAudio: "assets/ani/musica/tu-poeta.mp3",
    clue: {
      id: "beginning-key",
      position: [-4.65, 1.7, -4.7],
      message: "Es mi promesa: ir en serio contigo, en tus momentos buenos y en los malos, sin mirar atrás y siempre con la guía de Dios.",
      hint: "Busca junto a la columna izquierda, al fondo de la sala. Entre sus detalles dorados te espera un corazón blanco."
    },
    symbolicObject: { type: "interlocked-rings", color: "#c9a564", secondColor: "#b48b56" },
    /* El orden de esta lista es el del recorrido. La captura va a la vitrina, la foto al marco del fondo
       ("frame": "portrait" para fotos verticales) y el video a la pantalla del pedestal. */
    exhibits: [
      {
        id: "te-vi",
        title: "Así me enamoré de ti",
        date: "Desde el 21 de noviembre",
        description: "Tus rizos, tus caras chistosas y esa sonrisa.",
        dedication: "Nos conocimos el 21 de noviembre, y bastó verte así, tal como eres, para quedarme pensando en ti. Sin filtros ni poses: tú, siendo tú. Con esto me enamoré.",
        photo: "assets/ani/sala01/collage.jpg",
        photoAlt: "Collage de seis fotos de Ani con el texto «ya sabes... de MI»",
        frame: "portrait",
        placeholder: "assets/first-date.svg",
        audio: null,
        audioLabel: "Escuchar a {sender}"
      },
      {
        id: "tu-sonrisa",
        title: "Esa sonrisa",
        date: "Mi video favorito",
        description: "Ocho segundos que vi más veces de las que admitiría.",
        dedication: "Ese gesto, esa sonrisa… ahí supe que estaba perdido. De todo lo que me has mostrado, este pedacito es el que más me enamoró.",
        video: "assets/ani/sala01/sonrisa.mp4",
        videoPoster: "assets/ani/sala01/sonrisa-portada.jpg",
        videoAspect: [4, 3]
      },
      {
        id: "me-gustas",
        title: "La primera vez que te dije que me gustabas",
        date: "1 de diciembre",
        description: "Te lo dije con un video… y lo entendiste a la primera.",
        dedication: "No me atreví a decirlo con mis propias palabras, así que dejé que un video hablara por mí. Tu «¿Te gusto?» todavía me saca una sonrisa. Sí, me gustas. Y mucho.",
        screenshot: "assets/ani/sala01/me-gustas.jpg",
        screenshotAlt: "Captura del chat: después del video, Ani pregunta «¿Te gusto?»"
      }
    ]
  },
  /* Sala 02. Cambia títulos, fechas, frases y archivos; quita una pieza y el total se recalcula solo.
     Límite del paquete completo: hasta 25 fotos y 5 videos (contando todas las salas). */
  /* Sala 02. Cambia títulos, fechas, frases y archivos; quita una pieza y el total se recalcula solo.
     Límite del paquete completo: hasta 25 fotos y 5 videos (contando todas las salas). */
  momentsRoom: {
    title: "Momentos que se quedaron",
    subtitle: "Hay conversaciones que terminan, pero nunca se van.",
    completionMessage: "Hay conversaciones que terminan, pero nunca se van. Esta sala ya forma parte de tu pasaporte.",
    zones: ["Palabras sinceras", "Del otro lado de la pantalla", "Siempre tú"],
    clue: {
      id: "moments-camera",
      message: "Hay retratos tuyos que no saldrán de mi cabeza ni de mi corazón.",
      hint: "Al entrar a «Del otro lado de la pantalla», busca un pequeño detalle dorado en el muro derecho."
    },
    exhibits: [
      { id: "sinceridad", type: "photo", zone: 0, frame: "portrait", title: "Te hablé con sinceridad", date: "11 de diciembre",
        phrase: "Con mis defectos, pero nunca con algo falso.",
        anecdote: "Te prometí que, aunque fuera con mis defectos, no cambiaría a algo falso, porque una niña tan sincera y tan bella merece la misma sinceridad. Y cuando me preguntaste por esa dedicatoria, te dije la verdad: era para alguien especial.",
        src: "assets/ani/sala02/02-sinceridad.jpg", alt: "captura del chat del 11 de diciembre" },
      { id: "lindas-palabras", type: "photo", zone: 0, frame: "portrait", title: "Te encantó lo que te decía", date: "Esa misma noche",
        phrase: "«Muy lindas palabras», me dijiste.",
        anecdote: "Te reíste, te gustó lo que te escribí y, sin saberlo, me diste un consejo que guardo hasta hoy: hacerlo no bajo mi sabiduría, sino bajo la de Dios.",
        src: "assets/ani/sala02/03-lindas-palabras.jpg", alt: "captura del chat: Ani responde «Muy lindas palabras»" },
      { id: "proverbios-cantares", type: "photo", zone: 0, frame: "portrait", title: "En las manos de Dios", date: "Esa misma noche",
        phrase: "Proverbios para entender. Cantares para amar.",
        anecdote: "Me dijiste que leyera Proverbios, para tener sabiduría y más entendimiento, y para poner mis acciones y proyectos en las manos de Dios, de modo que los planes cobren firmeza y sentido. Y luego Cantares, para demostrar que el esfuerzo es real y constante.",
        src: "assets/ani/sala02/04-proverbios-cantares.jpg", alt: "captura del chat: «Léete Proverbios, y entenderás. Y luego Cantares»" },
      { id: "tu-poeta", type: "photo", zone: 1, frame: "square", title: "Tu poeta", date: "9 de diciembre",
        phrase: "Nadie te había dedicado «Tu poeta». Hasta ahora.",
        anecdote: "Subiste que todavía nadie te había dedicado «Tu poeta», de Alex Campos. Yo subí una indirecta: que aquí estaba, aprendiéndome tu canción. Lo notaste: «¿Quién? ¿Tú?». Obvio. Por eso es la canción que suena en la primera sala.",
        src: "assets/ani/sala02/05-tu-poeta.jpg", alt: "captura del chat: «¿Quién? ¿Tú?» «Obvio»" },
      { id: "capturas", type: "photo", zone: 1, frame: "portrait", title: "Mis capturas favoritas", date: "En nuestras videollamadas",
        phrase: "Pasabas tú, y yo tenía que guardar el momento.",
        anecdote: "En cada videollamada terminaba haciéndote capturas sin que te dieras cuenta. No eran tan random: eran mi manera de quedarme con un pedacito de ti.",
        src: "assets/ani/sala02/06-capturas.jpg", alt: "captura de una videollamada: Ani sonríe" },
      { id: "detras-de-la-pantalla", type: "photo", zone: 1, frame: "landscape", title: "Detrás de la pantalla… por ahora", date: "En nuestras videollamadas",
        phrase: "Cada momento contigo vale la pena.",
        anecdote: "Amé y amo cada momento contigo, aunque sea detrás de una pantalla. Por ahora.",
        src: "assets/ani/sala02/07-detras-de-la-pantalla.jpg", alt: "captura de una videollamada entre los dos" },
      { id: "siempre", type: "photo", zone: 2, frame: "portrait", title: "Siempre", date: "9 de diciembre",
        phrase: "No hay pastilla que me haga dejar de pensar en ti.",
        anecdote: "Me dolía la cabeza y me preguntaste si ya me había tomado algo. La verdad es que no existe ninguna pastilla que me haga dejar de pensar en ti. Ni ese día, ni ahora. Siempre.",
        src: "assets/ani/sala02/08-siempre.jpg", alt: "captura del chat: «Es que no hay ninguna pastilla que me haga dejar de pensar en ti»" },
      { id: "piropo", type: "photo", zone: 2, frame: "portrait", title: "Un piropo solo para ti", date: "Cada día",
        phrase: "De tanto pensarte, me tienes desvelado.",
        anecdote: "Podía empezar con un buenos días o con cualquier cosa, pero siempre encontraba la forma de dedicarte un piropo único. «No lo vi venir», me decías. Yo sí: siempre fuiste tú.",
        src: "assets/ani/sala02/09-piropo.jpg", alt: "captura del chat: «De tanto pensarte me tienes desvelado»" },
      { id: "sin-filtros", type: "photo", zone: 2, frame: "portrait", slot: "center", title: "Tú, sin filtros", date: "Así te quiero ver siempre",
        phrase: "Cuando eres tú, el mundo no te puede detener.",
        anecdote: "Esa forma de ser es lo que más me encanta de ti: cuando eres tú, sin filtros, sin poses, y el mundo no te puede detener. Esa es la chica que me tiene enamorado.",
        src: "assets/ani/sala02/10-sin-filtros.jpg", alt: "Ani con gorra negra, lentes de sol y blusa rosa, posando con actitud" }
    ]
  },
  /* Sala 03. Cada objeto puede usar un modelo de demostración (object: "cups", "tickets", "flower",
     "suitcase", "note", "keychain"), un modelo propio .glb en "model" o, con object: "photo",
     una fotografía enmarcada sobre el pedestal ("photo"). "position" va de 1 a 6 alrededor de la mesa.
     Las fotos complementarias ("photo") cuentan dentro del límite de 25 fotografías del museo. */
  littleThingsRoom: {
    title: "Pequeñas cosas, grandes recuerdos",
    subtitle: "Para cualquiera son cosas pequeñas. Para mí, cada una tiene algo de ti.",
    completionMessage: "Lo pequeño también puede decir mucho. Ya tienes el sello de esta sala.",
    clue: {
      id: "little-things-flower",
      message: "Los detalles más bellos también guardan sorpresas, yo descubriré las tuyas.",
      hint: "Ve a la mesa redonda del centro y rodéala por la derecha: en el borde que mira hacia la derecha brilla una florecita dorada. Tócala."
    },
    /* Objetos hechos para Ani: salchipapa, songs, whiteHeart, swan, gameLogo, bible. */
    objects: [
      { id: "salchipapa", object: "salchipapa", position: 1, title: "Una salchipapa", date: "Nuestro antojo",
        description: "Un antojo que ya tiene tu nombre.",
        message: "Hay comidas que ya no puedo ver sin acordarme de ti, y la salchipapa es una de ellas. La próxima, si Dios quiere, nos la comemos juntos." },
      { id: "canciones", object: "songs", position: 2, title: "Canciones para ti", date: "Las que aún no te canto",
        description: "Canciones que escribí de tanto pensarte.",
        message: "Esta hoja guarda las canciones que te he hecho y que todavía no te he cantado. Algunas nacieron sin planearlo, de tanto pensar en ti. Un día te las voy a cantar todas.",
        noteText: "Para Ani\nDe tanto pensarte\nme nacen canciones,\nversos que guardo\npara cuando te vea…" },
      { id: "corazon-blanco", object: "whiteHeart", position: 3, title: "Un corazón blanco", date: "Uno de tus emojis favoritos",
        description: "Amor puro, cariño sincero.",
        message: "🤍 Es uno de tus emojis favoritos, y te queda perfecto: un cariño puro y sincero, sin tanta carga, pero lleno de verdad. Así es lo que siento por ti." },
      { id: "cisne", object: "swan", position: 4, title: "Un cisne", date: "Otro de tus emojis favoritos",
        description: "Elegancia, belleza y un amor fiel.",
        message: "🦢 Me recuerda tu elegancia, la belleza que llevas y tu sinceridad. Dicen que los cisnes son fieles toda la vida, como sus promesas. Así quiero ser contigo." },
      { id: "roblox", object: "gameLogo", position: 5, title: "Nuestro juego favorito", date: "Roblox",
        description: "Risas, sustos y muchas horas juntos.",
        message: "El juego que más nos ha hecho reír, y también asustarnos, en tantos momentos. Contigo hasta perder se disfruta." },
      { id: "biblia", object: "bible", position: 6, title: "Mi guía", date: "Cada día",
        description: "Lo que me acerca a Dios, gracias a ti.",
        message: "Por la conexión que tienes con Dios, que me hace cada día conectar con el Señor Jesús, para que Él sea mi guía y mi consejero día a día." }
    ]
  },
  /* Sala 04. Cambia fotos, textos, audios y canciones. Las fotos cuentan en el límite de 25 del museo
     (puedes reutilizar imágenes ya usadas); las canciones, en el máximo de 5. Una canción sin "audio"
     ni "link" no se muestra. "audio" es un archivo local (por ejemplo assets/sala04/cancion.mp3). */
  youRoom: {
    title: "Así te veo yo",
    subtitle: "Quería que, por un momento, pudieras verte a través de mis ojos.",
    completionMessage: "Esta sala guarda algo que quería que supieras: todo lo que veo en ti.",
    clue: {
      id: "you-star",
      message: "Hay formas de brillar que solo descubrimos al conocer a alguien. Has encontrado otra parte de la sorpresa.",
      hint: "Acércate al caballete del centro y mira abajo, a la derecha de sus patas: ahí brilla una estrella dorada. Tócala."
    },
    portraits: [
      { id: "esa-mirada", title: "Esa mirada", phrase: "Ojitos preciosos.",
        dedication: "Esa mirada que me conecta con tu alma: ojitos preciosos que proyectan dulzura, ternura y sinceridad.",
        photo: "assets/ani/sala04/esa-mirada.jpg", alt: "Ani abrazada a una cobija, mirando a la cámara", audio: null },
      { id: "tantas-formas", title: "Tantas formas de ser hermosa", phrase: "Única, básica pero bella.",
        dedication: "Única, básica pero bella, fina pero humilde. Tienes tantas formas de ser hermosa, y todas me encantan cada día más.",
        photo: "assets/ani/sala04/tantas-formas.jpg", alt: "Ani con camiseta negra, acomodándose el cabello", audio: null },
      { id: "esa-calma", title: "Esa calma tuya", phrase: "Lo que admiro de ti.",
        dedication: "Admiro esa calma que le transmites a todos, aunque a veces se te salga lo loquita 😜. Ese amor por tus mascotas y esa paz que muestras, aunque tengas tus días complicados. Aun así, sigues siendo tú.",
        photo: "assets/ani/sala04/esa-calma.jpg", alt: "Ani dormida junto a su gato blanco", audio: null },
      { id: "frente-al-mar", title: "Tu luz", phrase: "Hasta un cielo nublado se ve bonito contigo.",
        dedication: "Frente al mar, con el cielo nublado, y aun así eras lo que más brillaba. Así te veo yo.",
        photo: "assets/ani/sala04/frente-al-mar.jpg", alt: "Ani en la playa al atardecer, con blusa lila, bajo una hilera de focos", audio: null }
    ],
    centerpiece: {
      id: "obra-central", title: "Mi obra favorita", plaque: "Hay algo más que quiero mostrarte.",
      photo: "assets/ani/sala04/obra-central.jpg", alt: "Ani guiñando un ojo, envuelta en una cobija",
      dedication: "De todo lo que he visto, esta es mi obra favorita: tú. Tu guiño, tus rizos y esa forma tan tuya de sonreír, que hace que cualquier día valga la pena."
    },
    /* "angle" en grados coloca cada canción alrededor del ábside (0 es el fondo). */
    songs: [
      { id: "made-for-me", angle: -48, title: "made for me", artist: "JVKE y ZVC", cover: null, audio: "assets/ani/sala04/made-for-me.mp3", link: null,
        dedication: "Hay canciones que parecen escritas para alguien. Esta me hace pensar en ti." },
      { id: "mai", angle: 0, title: "M.A.I", artist: "Milo J", cover: null, audio: "assets/ani/sala04/mai.mp3", link: null,
        dedication: "Cada vez que la escucho, apareces tú." },
      { id: "nina-bonita", angle: 48, title: "Niña bonita", artist: "Binomio de Oro de América", cover: null, audio: "assets/ani/sala04/nina-bonita.mp3", link: null,
        dedication: "Porque así te veo: una niña bonita, por dentro y por fuera." }
    ]
  },
  /* Sala 05. Cinco planes que {sender} quiere vivir contigo, cada uno como una obra por crear.
     "scene" elige el pequeño escenario 3D del marco: dinner, journey, first-time, slow-day o dream.
     "photo" (opcional) reemplaza el escenario por una fotografía o ilustración y cuenta en el límite de 25.
     "invitation" (opcional, solo en un plan): fecha, hora, lugar y mensaje. Deja vacío lo que no quieras mostrar. */
  futureRoom: {
    title: "Planes que sueño contigo",
    subtitle: "No sé lo que traerá el tiempo, pero si Dios lo permite, me encantaría vivir todo esto a tu lado.",
    completionMessage: "Todavía quedan muchas cosas por vivir. Esta sala ya tiene su sello.",
    clue: {
      id: "future-compass",
      message: "No sabemos cada paso que viene, pero podemos elegir hacia dónde caminar juntos, con Dios con nosotros por delante.",
      hint: "Ve a la mesa del libro y rodéala por la izquierda: bajo el borde de ese costado brilla una brújula dorada. Tócala."
    },
    book: {
      title: "¿Por cuál te gustaría empezar?",
      empty: "Cuando encuentres un plan que te ilusione, puedes guardarlo aquí.",
      choose: "Me gustaría empezar por este"
    },
    plans: [
      { id: "feria", scene: "fair", title: "Una noche en la feria",
        description: "Llevarte a una de las ferias de Santa Marta y subirnos a todas las atracciones.",
        dedication: "Algún día quiero verte reír en la rueda de la fortuna y gritar en las atracciones, a mi lado.",
        photo: null, photoAlt: "", invitation: null },
      { id: "restaurante", scene: "dinner", title: "Una mesa para dos",
        description: "Hay un restaurante al que pienso llevarte algún día.",
        dedication: "Y después de ese, muchos más, con Dios mediante.",
        photo: null, photoAlt: "", invitation: null },
      { id: "pijamas", scene: "pajamas", title: "Pijamas para compartir",
        description: "Unas pijamas para compartirlas juntos.",
        dedication: "Para las noches de pelis, las llamadas largas y los días en que solo quiero estar cerca de ti.",
        photo: null, photoAlt: "", invitation: null },
      { id: "pelis", scene: "slow-day", title: "Cine o pelis en casa",
        description: "Ir al cine, o quedarnos en casa con una película y algo rico para comer.",
        dedication: "No todos nuestros planes tienen que ser grandes. A veces solo quiero tiempo contigo y seguir conociéndote mucho más.",
        photo: null, photoAlt: "", invitation: null },
      { id: "familia", scene: "family", title: "Conocer a tu familia",
        description: "Una meta: conocer a toda tu familia y hacer una salida o una comida todos juntos.",
        dedication: "Quiero conocer a las personas que te hicieron ser quien eres y sentarme con ellos a la mesa.",
        photo: null, photoAlt: "", invitation: null },
      { id: "iglesia", scene: "church", title: "Ir a la iglesia juntos",
        description: "Sentarnos uno al lado del otro, cantar y escuchar la Palabra.",
        dedication: "Lo más bonito que podría construir contigo es algo que tenga a Dios en el centro.",
        photo: null, photoAlt: "", invitation: null }
    ]
  },
  /* Sala 06, el cierre. Se abre con los cinco primeros sellos; las pistas solo abren la vitrina secreta.
     La foto, el video y la foto opcional de la sorpresa cuentan en los límites de 25 fotos y 5 videos
     (una ruta ya usada en otra sala no vuelve a contar). Deja en null o "" lo que no quieras mostrar. */
  artworkRoom: {
    title: "Una obra para ti",
    subtitle: "Después de todo este recorrido, hay algo que quiero decirte.",
    completionTitle: "Has recorrido tu museo",
    completionMessage: "La visita termina aquí. Esta historia apenas empieza.",
    centerpiece: {
      id: "obra-final", plaque: "Para ti",
      photo: "assets/ani/sala04/obra-central.jpg", alt: "Ani guiñando un ojo, abrigada con una cobija",
      credit: null,
      eyebrow: "Apaete de Anibia · Mi primer regalo, promesa de todos los que vendrán",
      date: "1 de enero de 2027",
      dedication: "Este museo tiene un poco de todas las cosas que hemos pasado, aún con nuestra distancia y desconocimiento, pero también es un poco de todo lo que en un futuro construiremos en el nombre poderoso de Dios, con esfuerzo y con fe. Son cosas que puedo guardar, detalles bellos que nunca se perderán y, más que nada, la dicha de que seas parte de mi 2027. Feliz año nuevo. Me hace ilusión todo lo que nos puede preparar el futuro, pero todavía toca esperar e ir paso a paso."
    },
    letter: {
      id: "carta",
      greeting: "{recipient}:",
      body: [
        "Quise regalarte algo que pudieras recorrer, porque lo que siento por ti no me cabía en un mensaje.",
        "Desde el 21 de noviembre no he dejado de pensarte. Me encanta cómo eres sin filtros, tu calma, tu risa y esa forma tan tuya de hacer bonitos los días, aunque todavía nos separe una pantalla.",
        "No sé todo lo que viene, pero sí sé lo que quiero: conocerte más, cuidarte, ir en serio contigo y caminar a tu lado con Dios por delante.",
        "Por eso hoy quiero preguntarte algo."
      ],
      closing: "Con todo mi cariño,",
      signature: "{sender}.",
      audio: null, audioLabel: "Escuchar mi voz"
    },
    /* La pregunta aparece al cerrar la carta. Cada «No» cambia de texto y hace crecer el «Sí»; al final los dos dicen «Sí». */
    /* La pregunta aparece al cerrar la carta, en un cuadro. Los tres primeros «No» cambian de texto (en broma);
       el cuarto es un «No» definitivo y se respeta. */
    question: {
      /* Worker de Cloudflare que guarda la respuesta (panel privado en /ani/panel/). Vacío = no se envía. */
      answerEndpoint: "https://museo-respuestas.cli0001091.workers.dev",
      plaque: "Una pregunta para ti",
      eyebrow: "UNA PREGUNTA PARA TI",
      intro: "No quiero apurarte, pero sí me nace preguntarte:",
      text: "¿Tú también sientes que esto va en serio y que vale la pena seguir conociéndonos con miras a algo más?",
      yes: "Sí", no: "No",
      noReplies: ["¿Segura?", "Piénsalo bien", "¿De verdad?"],
      yesFace: "😊",
      yesEyebrow: "DIJISTE QUE SÍ",
      yesTitle: "¡Me haces muy feliz!",
      yesMessage: "Gracias por darme el chance. Vamos a intentarlo paso a paso, sin prisa y con Dios por delante.",
      noFace: "🤍",
      noEyebrow: "GRACIAS POR TU SINCERIDAD",
      noTitle: "Lo respeto de corazón",
      noMessage: "Gracias por ser honesta conmigo y por recorrer este museo. Lo que hay en cada sala sigue siendo tuyo.",
      continueLabel: "Continuar"
    },
    video: null,
    vitrine: {
      title: "Una sorpresa para ti",
      message: "Si tu respuesta ha sido sí, tengo planeado ir a Colombia entre el 21 o 22 hasta el 28 de enero, para tu cumpleaños, y pasarla muy bien juntos 🥹. Conocer a tu familia y todo lo que me puedas enseñar de Colombia jsjs, aunque sé que no sales mucho.",
      kind: "Una invitación especial",
      date: "", place: "", instructions: "",
      photo: null, photoAlt: ""
    },
    card: {
      phrase: "Hay cosas que merecen su propio museo",
      fileName: "museo-para-ani.png"
    }
  }
};
