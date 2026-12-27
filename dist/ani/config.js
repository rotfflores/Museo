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
    { id: "little-things", title: "Pequeñas cosas, grandes recuerdos.", route: null, piecesFrom: "littleThingsRoom" },
    { id: "you", title: "Así te veo yo.", route: null, piecesFrom: "youRoom" },
    { id: "future", title: "Lo que todavía nos espera.", route: null, piecesFrom: "futureRoom" },
    { id: "artwork", title: "Una obra para ti.", route: null, piecesFrom: "artworkRoom", requires: ["beginning", "moments", "little-things", "you", "future"] }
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
      message: "Toda historia tiene un comienzo. Has encontrado el nuestro.",
      hint: "Busca junto a la columna izquierda, al fondo de la sala. En sus detalles dorados hay algo que puede abrir nuevas historias."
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
      message: "Hay instantes que merecen quedarse con nosotros. Has encontrado otra parte de la sorpresa.",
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
      { id: "sin-filtros", type: "photo", zone: 2, frame: "portrait", title: "Tú, sin filtros", date: "Así te quiero ver siempre",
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
    subtitle: "Para cualquiera son objetos. Para nosotros, son parte de nuestra historia.",
    completionMessage: "Lo pequeño también puede guardar una historia enorme. Ya tienes el sello de esta sala.",
    clue: {
      id: "little-things-flower",
      message: "Los detalles también guardan secretos. Has encontrado otra parte de la sorpresa.",
      hint: "Ve a la mesa redonda del centro y rodéala por la derecha: en el borde que mira hacia la derecha brilla una florecita dorada. Tócala."
    },
    objects: [
      { id: "tazas", object: "cups", model: null, position: 1, title: "Un café contigo", date: "Nuestras tardes de café",
        description: "Representan las conversaciones y el tiempo compartido.",
        dedication: "Muchas veces mi parte favorita del día fue sentarme contigo y hablar de cualquier cosa.",
        message: "", photo: null, photoAlt: "", audio: null, audioLabel: "Escuchar este recuerdo" },
      { id: "entradas", object: "tickets", model: null, position: 2, title: "Nuestra función favorita", date: "Una noche de cine",
        description: "Representan una salida especial.",
        dedication: "No recuerdo cada escena de la película, pero sí lo que sentí al tenerte a mi lado.",
        message: "", ticketText: "CINE · SALA 4 · FILA F", photo: null, photoAlt: "", audio: null },
      { id: "flor", object: "flower", model: null, position: 3, title: "Un detalle que se quedó", date: "Un día cualquiera",
        description: "Representa un regalo o gesto de cariño.",
        dedication: "Era una manera pequeña de decirte algo enorme: estaba pensando en ti.",
        message: "", cardText: "Pensé en ti", photo: null, photoAlt: "", audio: null },
      { id: "maleta", object: "suitcase", model: null, position: 4, title: "Donde fuimos juntos", date: "Nuestro primer viaje",
        description: "Representa un viaje o una aventura.",
        dedication: "El destino era una parte del viaje. La otra, y mi favorita, era compartirlo contigo.",
        message: "", tags: ["Oaxaca", "Playa del Carmen", "Ciudad de México"], photo: null, photoAlt: "", audio: null },
      { id: "nota", object: "note", model: null, position: 5, title: "Algo que quería decirte", date: "Un mensaje guardado",
        description: "Representa un mensaje guardado.",
        dedication: "Hay palabras que merecen conservarse porque todavía significan lo mismo.",
        message: "", noteText: "Gracias por quedarte. Contigo todo se siente como casa.", photo: null, photoAlt: "", audio: null },
      { id: "llavero", object: "keychain", model: null, position: 6, title: "Solo nosotros sabemos", date: "Nuestra pequeña historia",
        description: "Un objeto que representa una anécdota que sólo nosotros entendemos.",
        dedication: "Tal vez nadie más entienda por qué esto es especial. Me gusta que nosotros sí.",
        message: "", photo: null, photoAlt: "", audio: null }
    ]
  },
  /* Sala 04. Cambia fotos, textos, audios y canciones. Las fotos cuentan en el límite de 25 del museo
     (puedes reutilizar imágenes ya usadas); las canciones, en el máximo de 5. Una canción sin "audio"
     ni "link" no se muestra. "audio" es un archivo local (por ejemplo assets/sala04/cancion.mp3). */
  youRoom: {
    title: "Así te veo yo",
    subtitle: "Quería que, por un momento, pudieras verte a través de mis ojos.",
    completionMessage: "Esta sala guarda algo que quería que supieras: todo lo que admiro de ti.",
    clue: {
      id: "you-star",
      message: "Hay formas de brillar que solo descubrimos al conocer a alguien. Has encontrado otra parte de la sorpresa.",
      hint: "Acércate al caballete del centro y mira abajo, a la derecha de sus patas: ahí brilla una estrella dorada. Tócala."
    },
    portraits: [
      { id: "alegria", title: "Tu manera de alegrar mis días", phrase: "Tu risa, siempre.",
        dedication: "Hay algo en tu risa que hace que hasta un día complicado se sienta más ligero.",
        photo: "assets/sala04/retrato-alegria.jpg", alt: "una mujer sonríe con luz cálida junto a una puerta", audio: null, audioLabel: "Escuchar a {sender}",
        credit: {author: "Konstantin Mishchenko", url: "https://www.pexels.com/photo/portrait-of-a-smiling-woman-in-warm-lighting-28442312/"} },
      { id: "admiro", title: "Lo que admiro de ti", phrase: "Tu fuerza tranquila.",
        dedication: "Admiro cómo sigues adelante, cómo te esfuerzas y cómo encuentras fuerzas incluso cuando las cosas cuestan.",
        photo: "assets/sala04/retrato-admiro.jpg", alt: "retrato sereno de una mujer de perfil con luz natural", audio: null, audioLabel: "Escuchar a {sender}",
        credit: {author: "Alina Chernii", url: "https://www.pexels.com/photo/portrait-of-a-woman-from-profile-18841733/"} },
      { id: "gestos", title: "Tus pequeños gestos", phrase: "Detalles que lo cambian todo.",
        dedication: "A veces es una pregunta, un abrazo o la forma en que me escuchas. Son detalles tuyos que para mí significan muchísimo.",
        photo: "assets/sala04/retrato-gestos.jpg", alt: "dos manos se entrelazan suavemente al atardecer", audio: null, audioLabel: "Escuchar a {sender}",
        credit: {author: "Jonathan Borba", url: "https://www.pexels.com/photo/romantic-couple-holding-hands-at-sunset-28961734/"} },
      { id: "ser-yo", title: "Contigo puedo ser yo", phrase: "Sin palabras perfectas.",
        dedication: "Me gusta poder hablar contigo sin tener que encontrar las palabras perfectas. Sentir que me escuchas también es una forma de sentirme querido.",
        photo: "assets/sala04/retrato-ser-yo.jpg", alt: "una mujer mira a través de una ventana con luz suave", audio: null, audioLabel: "Escuchar a {sender}",
        credit: {author: "behrouz sasani", url: "https://www.pexels.com/photo/portrait-of-a-woman-through-a-window-5590429/"} },
      { id: "elegirte", title: "Te sigo eligiendo", phrase: "Hoy y todos los días.",
        dedication: "Por lo que hemos vivido y por todo lo que sigo descubriendo de ti. Me hace feliz continuar esta historia contigo.",
        photo: "assets/sala04/retrato-elegirte.jpg", alt: "una mujer iluminada por el sol al atardecer en un paisaje natural", audio: null, audioLabel: "Escuchar a {sender}",
        credit: {author: "rasul lotfi", url: "https://www.pexels.com/photo/woman-portrait-at-sunset-14411942/"} }
    ],
    centerpiece: {
      id: "obra-central", title: "Mi obra favorita", plaque: "Hay algo más que quiero mostrarte.",
      photo: "assets/sala04/obra-favorita.jpg", alt: "una pareja se abraza con sus frentes juntas bajo una luz cálida",
      credit: {author: "Oğuz Uğur", url: "https://www.pexels.com/photo/portrait-of-hugging-couple-20103982/"},
      dedication: "Después de todo lo que has visto, quería decirte algo sencillo: me encanta la persona que eres y me hace feliz compartir mi vida contigo."
    },
    /* "near" indica junto a qué retrato (1 a 5) va cada estación. Audios aportados por el usuario. */
    songs: [
      { id: "cancion-inicio", near: 1, title: "When I Look at You", artist: "Miley Cyrus", cover: null, audio: "assets/sala04/when-i-look-at-you.mp3", link: null,
        dedication: "Mirarte me devuelve la calma. Contigo me siento en casa." },
      { id: "cancion-ti", near: 3, title: "Just the Way You Are", artist: "Bruno Mars", cover: null, audio: "assets/sala04/just-the-way-you-are.mp3", link: null,
        dedication: "Me encantas tal como eres, incluso cuando tú misma lo olvidas." },
      { id: "cancion-juntos", near: 5, title: "Perfect", artist: "Ed Sheeran", cover: null, audio: "assets/sala04/perfect.mp3", link: null,
        dedication: "Un baile contigo y todos los días que quiero compartir a tu lado." }
    ]
  },
  /* Sala 05. Cinco planes que {sender} quiere vivir contigo, cada uno como una obra por crear.
     "scene" elige el pequeño escenario 3D del marco: dinner, journey, first-time, slow-day o dream.
     "photo" (opcional) reemplaza el escenario por una fotografía o ilustración y cuenta en el límite de 25.
     "invitation" (opcional, solo en un plan): fecha, hora, lugar y mensaje. Deja vacío lo que no quieras mostrar. */
  futureRoom: {
    title: "Lo que todavía nos espera",
    subtitle: "Este museo guarda nuestra historia. Aquí empieza lo que todavía podemos escribir.",
    completionMessage: "Todavía quedan recuerdos por crear. Esta sala ya tiene su sello.",
    clue: {
      id: "future-compass",
      message: "No sabemos cada paso que viene, pero podemos elegir hacia dónde caminar juntos.",
      hint: "Ve a la mesa del libro y rodéala por la izquierda: bajo el borde de ese costado brilla una brújula dorada. Tócala."
    },
    book: {
      title: "Nuestro próximo capítulo",
      empty: "Cuando encuentres un plan que te ilusione, puedes guardarlo aquí.",
      choose: "Me gustaría empezar por este"
    },
    plans: [
      { id: "cita", scene: "dinner", title: "Una cita solo para nosotros",
        description: "Una cena tranquila o un picnic, sin prisas y sin nadie más.",
        dedication: "Quiero seguir haciendo espacio para nosotros, incluso entre los días más ocupados.",
        photo: null, photoAlt: "",
        invitation: { date: "", time: "", place: "",
          message: "Ejemplo de invitación: me gustaría invitarte a una noche solo para nosotros. Cuando tú quieras, elegimos juntos el día." } },
      { id: "lugar", scene: "journey", title: "Un lugar por descubrir",
        description: "Visitar una ciudad, una playa o un pueblo que ninguno de los dos conozca.",
        dedication: "Todavía hay lugares que no conozco y que me gustaría descubrir contigo.",
        photo: null, photoAlt: "", invitation: null },
      { id: "primera-vez", scene: "first-time", title: "Nuestra próxima primera vez",
        description: "Una clase de baile, cocinar una receta nueva o probar algo que nunca hemos hecho.",
        dedication: "Me gusta pensar que todavía nos quedan muchas primeras veces juntos.",
        photo: null, photoAlt: "", invitation: null },
      { id: "sin-prisa", scene: "slow-day", title: "Un día sin prisa",
        description: "Una tarde de películas, un desayuno largo y tiempo para descansar.",
        dedication: "No todos nuestros planes tienen que ser grandes. A veces solo quiero tiempo contigo.",
        photo: null, photoAlt: "", invitation: null },
      { id: "sueno", scene: "dream", title: "Un sueño compartido",
        description: "Una meta significativa que elijamos juntos y que podamos construir a nuestro ritmo.",
        dedication: "Este espacio es para algo que nos ilusione a los dos y que podamos construir a nuestro ritmo.",
        photo: null, photoAlt: "", invitation: null }
    ]
  },
  /* Sala 06, el cierre. Se abre con los cinco primeros sellos; las pistas solo abren la vitrina secreta.
     La foto, el video y la foto opcional de la sorpresa cuentan en los límites de 25 fotos y 5 videos
     (una ruta ya usada en otra sala no vuelve a contar). Deja en null o "" lo que no quieras mostrar. */
  artworkRoom: {
    title: "Una obra para ti",
    subtitle: "Después de recorrer nuestra historia, hay algo más que quiero decirte.",
    completionTitle: "Has recorrido nuestro museo",
    completionMessage: "La visita termina aquí. Nuestra historia continúa.",
    centerpiece: {
      id: "obra-final", plaque: "Nuestra historia sigue",
      photo: "assets/sala06/obra-final-atardecer.jpg", alt: "Pareja abrazada de espaldas frente al mar durante un atardecer",
      credit: {author: "Roshan Fotowala", url: "https://www.pexels.com/photo/couple-embracing-on-a-beach-at-sunset-15716670/"},
      /* Cambia "celebration" en la parte superior (por ejemplo "Nuestro sexto mes juntos") y adapta la dedicatoria. */
      dedication: "Este museo tiene un poco de lo que hemos vivido, pero hay mucho que ninguna sala podría guardar. Gracias por compartir tu tiempo, tu cariño y tu historia conmigo. Feliz aniversario. Me hace ilusión todo lo que todavía nos espera."
    },
    letter: {
      id: "carta",
      greeting: "{recipient}:",
      body: [
        "Quería regalarte algo que pudieras recorrer, porque nuestra historia está hecha de muchos momentos.",
        "Mientras preparaba este museo, recordé cómo empezamos, las cosas pequeñas que compartimos y todo lo que admiro de ti. Me hizo feliz darme cuenta de cuántos recuerdos hemos construido.",
        "Gracias por las conversaciones, las risas y el tiempo juntos. Espero que al visitar estas salas hayas sentido el cariño con el que elegí cada detalle.",
        "Feliz aniversario. Todavía tengo muchas ganas de seguir creando recuerdos contigo."
      ],
      closing: "Con amor,",
      signature: "{sender}.",
      /* Narración opcional, por ejemplo assets/sala06/mi-voz.mp3. */
      audio: null, audioLabel: "Escuchar mi voz"
    },
    /* Dedicatoria audiovisual opcional: { src: "assets/sala06/dedicatoria.mp4", poster: null, title: "..." }. */
    video: null,
    vitrine: {
      title: "Una cita para seguir escribiendo nuestra historia",
      message: "Este regalo incluye una tarde para nosotros: tu comida favorita, una película que elijas y tiempo para disfrutar juntos.",
      kind: "Una invitación especial",
      date: "", place: "", instructions: "",
      photo: null, photoAlt: ""
    },
    card: {
      phrase: "Nuestra historia merece su propio museo",
      fileName: "nuestro-museo-recuerdo.png"
    }
  }
};
