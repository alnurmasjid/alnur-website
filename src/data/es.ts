import type { SiteCopy } from "./types";
import { site } from "./constants";

const horario = [
  { day: "Viernes", title: "Islam 101 / Nuevos musulmanes", time: "6:00 PM", audience: "Abierto a todos" },
  { day: "Viernes", title: "Jóvenes musulmanes", time: "Entre Asr e Isha", audience: "Varones de secundaria" },
  { day: "Domingo", title: "Alnur Sprouts Academy", time: "10:30 AM–3:00 PM", audience: "Edades 5+" },
  { day: "Domingo", title: "Halaqa dominical", time: "En Maghrib", audience: "Comunidad" },
  { day: "Domingo–jueves", title: "Dar ul Quran", time: "12:00–2:00 PM", audience: "Estudiantes del Corán" },
  { day: "Lunes–jueves", title: "Programa de verano Sprouts", time: "10:30 AM–2:00 PM", audience: "Edades 5+" }
];

export const es: SiteCopy = {
  languageName: "Español",
  dir: "ltr",
  locale: "es_US",
  metaDescription: "Horarios de oración, Jumuah, programas, eventos, servicios e información comunitaria de Alnur Mosque Islamic Center en Louisville.",
  skip: "Saltar al contenido principal",
  navLabel: "Navegación principal",
  nav: {
    about: "Nosotros",
    programs: "Programas",
    services: "Servicios",
    events: "Eventos",
    donate: "Donar",
    contact: "Contacto"
  },
  common: {
    prayerTimes: "Horarios de oración",
    askAlnur: "Pregunta a Alnur",
    donate: "Donar",
    address: "Dirección",
    phone: "Teléfono",
    email: "Correo",
    directions: "Cómo llegar",
    social: "Sigue a Alnur",
    menu: "Menú",
    close: "Cerrar",
    learnMore: "Más información",
    confirmSchedule: "Los horarios pueden cambiar. Confirma antes de tu primera visita.",
    monthlyCalendar: "Calendario mensual",
    masjidalSource: "Horario en vivo de Masjidal",
    jumuah: "Jumuah",
    khutbah: "Jutba",
    salah: "Oración",
    noEvent: "No hay un evento especial publicado actualmente.",
    currentLanguage: "Idioma",
    footerNote: "Un hogar acogedor para la adoración, el conocimiento y la comunidad.",
    backHome: "Volver al inicio"
  },
  home: {
    eyebrow: "Oración · Conocimiento · Comunidad",
    title: "Ven como eres. Sal más cerca de Allah.",
    messages: [
      "Ven como eres. Sal más cerca de Allah.",
      "Tu lugar en la comunidad te espera.",
      "Una casa de oración. Un hogar para todos.",
      "Arraigados en la fe. Creciendo juntos.",
      "Ora, aprende y forma parte de la comunidad.",
      "Sea tu primera visita o vengas cada día, eres bienvenido."
    ],
    intro: "Alnur es una mezquita acogedora en Louisville para la oración diaria, el conocimiento beneficioso, el Corán, los jóvenes, las familias y quien esté dando sus primeros pasos hacia el Islam.",
    primary: "Ver horarios",
    secondary: "Hablar con alguien",
    welcomeEyebrow: "Bienvenido a casa",
    welcomeTitle: "Sirviendo a Louisville y el sur de Indiana desde 2008.",
    welcomeBody: "Alnur reúne a musulmanes de muchos orígenes alrededor de la adoración, el conocimiento auténtico, el servicio y la buena compañía. Visites cada día o nunca hayas entrado a una mezquita, hay un lugar para ti.",
    exploreEyebrow: "Empieza aquí",
    exploreTitle: "Lo más importante, fácil de encontrar.",
    exploreBody: "Encuentra la próxima oración, una clase regular, ayuda en un momento importante o una persona real que responda tu pregunta.",
    programsEyebrow: "Cada semana",
    programsTitle: "Construye una rutina alrededor de la mezquita.",
    programsBody: "Aprendizaje regular para nuevos musulmanes, jóvenes, familias y estudiantes del Corán.",
    galleryEyebrow: "La vida en Alnur",
    galleryTitle: "La fe crece en comunidad.",
    galleryBody: "Aprendizaje, comidas, servicio, jóvenes y los momentos cotidianos que hacen de la mezquita un hogar.",
    donationTitle: "Ayuda a mantener la casa de Allah.",
    donationBody: "Tu apoyo sostiene la oración, la educación coránica, los programas familiares, la dawah y el servicio comunitario.",
    priorities: [
      { title: "Oración y Jumuah", body: "Horarios de salah e iqamah en vivo desde Masjidal, con el horario del viernes.", meta: "Actualización automática", link: { label: "Ver horarios", href: "#prayer" } },
      { title: "¿Pensando en el Islam?", body: "Haz tu pregunta en privado. Un representante de confianza de Alnur responderá con atención.", meta: "Sin presión ni juicio", link: { label: "Hablar con nosotros", href: "contact#new-muslim" } },
      { title: "Halaqas y programas", body: "Aprendizaje para adultos, jóvenes, niños, nuevos musulmanes y estudiantes del Corán.", meta: "Cada semana", link: { label: "Ver programas", href: "programs" } },
      { title: "Eventos y anuncios", body: "Mira lo próximo y dónde Alnur comparte las novedades urgentes.", meta: "Noticias comunitarias", link: { label: "Ver eventos", href: "events" } }
    ],
    programs: [
      { day: "Viernes · 6:00 PM", title: "Islam 101 / Nuevos musulmanes", body: "Fundamentos del Islam y práctica del Corán en un ambiente acogedor.", meta: "Abierto a todos", link: { label: "Detalles", href: "programs" } },
      { day: "Viernes · Asr a Isha", title: "Jóvenes musulmanes", body: "Aprendizaje, hermandad, recreación y conexión con la mezquita.", meta: "Varones de secundaria", link: { label: "Detalles", href: "programs" } },
      { day: "Domingo · Maghrib", title: "Halaqa dominical", body: "Recordatorios y conocimiento beneficioso con el sheij Abu Zakariyya.", meta: "Comunidad", link: { label: "Detalles", href: "programs" } },
      { day: "Domingo–jueves", title: "Dar ul Quran", body: "Aprendizaje y práctica del Corán para estudiantes de la mezquita.", meta: "12:00–2:00 PM", link: { label: "Detalles", href: "programs" } }
    ]
  },
  pages: {
    about: {
      eyebrow: "Sobre Alnur",
      title: "Adoración, conocimiento y comunidad.",
      intro: "Alnur Mosque Islamic Center sirve a los musulmanes de Louisville y el sur de Indiana con oración diaria, aprendizaje, programas familiares y apoyo comunitario.",
      primary: { label: "Ver programas", href: "programs" },
      secondary: { label: "Planear una visita", href: "contact" },
      sections: [
        { eyebrow: "Nuestra misión", title: "Un hogar firme para la fe y el servicio.", intro: "Desde 2008, Alnur ha crecido como centro espiritual, educativo y comunitario. Ofrecemos orientación sólida, recursos beneficiosos y un entorno de apoyo basado en el Corán y la Sunnah.", tone: "soft" },
        {
          eyebrow: "Lo que ofrecemos", title: "Sirviendo a toda la comunidad.", cards: [
            { title: "Salah diaria y Jumuah", body: "Cinco oraciones diarias y la oración del viernes, con horarios en vivo.", link: { label: "Ver horarios", href: "/es/#prayer" } },
            { title: "Educación islámica", body: "Halaqas, Corán, fundamentos del Islam, árabe y programas para niños y adultos.", link: { label: "Ver programas", href: "programs" } },
            { title: "Jóvenes y familias", body: "Aprendizaje, hermandad, recreación y programas familiares." },
            { title: "Servicios comunitarios", body: "Nikah, apoyo funerario, alcance comunitario y eventos según las normas islámicas.", link: { label: "Ver servicios", href: "services" } },
            { title: "Instalaciones", body: "Biblioteca pequeña, salón comunitario, estacionamiento amplio y área de recreación." },
            { title: "Acercamiento", body: "Jornada de puertas abiertas, celebraciones de Eid, comidas y bienvenida a nuestros vecinos." }
          ]
        },
        { eyebrow: "Nuestra historia", title: "Creciendo juntos con gratitud.", intro: "Un grupo dedicado se trasladó desde un espacio más pequeño para responder a las necesidades de la comunidad. Ese espíritu de cooperación sigue guiando a Alnur.", tone: "dark" },
        {
          eyebrow: "Liderazgo", title: "Sirviendo con responsabilidad.", cards: [
            { title: "Sh. Mustafa Abu Shweimeh", body: "Presidente" },
            { title: "Br. Rachid Hamlouchi", body: "Vicepresidente" },
            { title: "Sh. Ahmed Saydi", body: "Secretario" }
          ]
        }
      ]
    },
    programs: {
      eyebrow: "Programas regulares",
      title: "Aprende, adora y crece.",
      intro: "Aprendizaje semanal para nuevos musulmanes, jóvenes, familias y estudiantes del Corán.",
      primary: { label: "Preguntar por un programa", href: "contact#message" },
      secondary: { label: "Ver eventos", href: "events" },
      sections: [
        { eyebrow: "Resumen semanal", title: "Un ritmo constante de aprendizaje.", intro: "Los horarios pueden cambiar durante días festivos o eventos especiales.", schedule: horario, tone: "soft" },
        {
          eyebrow: "Programas actuales", title: "Encuentra un buen lugar para comenzar.", cards: [
            { title: "Islam 101 / Nuevos musulmanes", body: "Fundamentos del Islam y práctica del Corán.", meta: "Viernes · 6:00 PM · Abierto a todos" },
            { title: "Jóvenes musulmanes", body: "Aprendizaje, hermandad, recreación y conexión.", meta: "Viernes · Asr a Isha · Varones de secundaria" },
            { title: "Halaqa dominical", body: "Recordatorios y conocimiento beneficioso.", meta: "Domingo · Maghrib · Sh. Abu Zakariyya" },
            { title: "Dar ul Quran", body: "Aprendizaje y práctica del Corán.", meta: "Domingo–jueves · 12:00–2:00 PM" },
            { title: "Alnur Sprouts Academy", body: "Corán, árabe y estudios islámicos para niños.", meta: "Domingo · 10:30 AM–3:00 PM · Edades 5+" },
            { title: "Programa de verano Sprouts", body: "Corán, árabe y estudios islámicos durante el verano.", meta: "Lunes–jueves · 10:30 AM–2:00 PM · Edades 5+" }
          ]
        },
        { eyebrow: "Comienza con conocimiento", title: "¿Nuevo en el Islam o regresando al aprendizaje?", intro: "Islam 101 es un espacio claro y acogedor para aprender, practicar el Corán y preguntar sin presión.", links: [
          { label: "Guía en español", href: "/downloads/primeros-pasos-en-el-islam.pdf", external: true },
          { label: "Guía en inglés", href: "/downloads/islam-onboarding.pdf", external: true },
          { label: "Hablar con nuestro equipo", href: "contact#new-muslim" }
        ], tone: "gold" }
      ]
    },
    services: {
      eyebrow: "Servicios comunitarios",
      title: "Apoyo en cada etapa de la vida.",
      intro: "Alnur sirve mediante la oración, el matrimonio, el apoyo funerario, la educación, el acercamiento y sus instalaciones.",
      primary: { label: "Solicitar un servicio", href: "contact#message" },
      secondary: { label: `Llamar al ${site.phoneDisplay}`, href: site.phoneHref },
      sections: [
        {
          eyebrow: "Momentos importantes", title: "Orientación cuando más importa.", intro: "Confirma requisitos, disponibilidad y arreglos antes de hacer planes.", cards: [
            { title: "Nikah / matrimonio islámico", body: "Alnur oficia matrimonios de acuerdo con las normas y los principios islámicos.", notice: "Requisito antes de la ceremonia: Visiten juntos la oficina del secretario de su condado con identificaciones válidas para obtener el formulario oficial de matrimonio.", link: { label: "Preguntar por Nikah", href: "contact#message" } },
            { title: "Apoyo funerario", body: "La mezquita ayuda a las familias con servicios funerarios según las normas islámicas.", meta: "Para una necesidad urgente, llama directamente.", link: { label: site.phoneDisplay, href: site.phoneHref } }
          ], tone: "soft"
        },
        {
          eyebrow: "Servicios regulares", title: "Una mezquita para toda la comunidad.", cards: [
            { title: "Salah y Jumuah", body: "Cinco oraciones diarias y la oración del viernes.", link: { label: "Ver horarios", href: "/es/#prayer" } },
            { title: "Educación islámica", body: "Corán, recordatorios semanales y clases para niños, jóvenes y adultos.", link: { label: "Ver programas", href: "programs" } },
            { title: "Jóvenes y hermanas", body: "Oportunidades de aprendizaje, apoyo y conexión." },
            { title: "Salidas comunitarias", body: "Viajes y recreación que fortalecen vínculos sanos." },
            { title: "Visitas y acercamiento", body: "Iniciativas para recibir a vecinos y visitantes.", link: { label: "Planear una visita", href: "contact" } },
            { title: "Biblioteca y salón", body: "Espacios comunitarios, estacionamiento y área de recreación.", link: { label: "Preguntar", href: "contact#message" } }
          ]
        }
      ]
    },
    events: {
      eyebrow: "Eventos y reuniones",
      title: "Reúnete, aprende y adora.",
      intro: "Encuentra anuncios, reuniones semanales y recuerdos de eventos anteriores.",
      primary: { label: "Programas semanales", href: "programs" },
      secondary: { label: "Eventos pasados", href: "past-events" },
      sections: [
        { eyebrow: "Próximamente", title: "No hay un evento especial publicado actualmente.", intro: "Las clases, halaqas, oraciones diarias y Jumuah continúan. Sigue a Alnur o contáctanos para anuncios urgentes.", links: [
          { label: "Ver programas", href: "programs" },
          { label: "Seguir Instagram", href: site.instagram, external: true }
        ], tone: "gold" },
        { eyebrow: "Cada semana", title: "Siempre hay una razón para volver.", cards: [
          { title: "Islam 101", body: "Fundamentos y práctica del Corán, abierto a todos.", meta: "Viernes · 6:00 PM" },
          { title: "Jóvenes musulmanes", body: "Aprendizaje y hermandad para varones de secundaria.", meta: "Viernes · Asr a Isha" },
          { title: "Halaqa dominical", body: "Recordatorios con el sheij Abu Zakariyya.", meta: "Domingo · Maghrib" }
        ] },
        { eyebrow: "Mantente conectado", title: "Anuncios donde ya estás.", cards: [
          { title: "Instagram", body: "Anuncios y fotos recientes.", link: { label: "Seguir", href: site.instagram, external: true } },
          { title: "Facebook", body: "Noticias de la comunidad.", link: { label: "Visitar", href: site.facebook, external: true } },
          { title: "YouTube", body: "Grabaciones y recordatorios.", link: { label: "Ver", href: site.youtube, external: true } }
        ] }
      ]
    },
    donate: {
      eyebrow: "Apoya a Alnur",
      title: "Ayuda a la mezquita a servir y crecer.",
      intro: "Tu contribución mantiene la casa de Allah y apoya el Corán, jóvenes, familias, dawah y servicio comunitario.",
      primary: { label: "Donar a la mezquita", href: site.donations.masjid, external: true },
      secondary: { label: "Compromiso mensual", href: site.donations.pledge, external: true },
      sections: [
        {
          eyebrow: "Donación segura", title: "Elige dónde ayudar.", cards: [
            { title: "Sadaqah para la mezquita", body: "Apoya gastos operativos y servicio comunitario.", link: { label: "Donar", href: site.donations.masjid, external: true } },
            { title: "Compromiso mensual", body: "Una donación recurrente sostiene los gastos regulares.", link: { label: "Comenzar", href: site.donations.pledge, external: true } },
            { title: "Dar ul Quran", body: "Apoya a estudiantes del Libro de Allah.", link: { label: "Apoyar", href: site.donations.quran, external: true } },
            { title: "Escuela islámica", body: "Apoya Corán, árabe y estudios islámicos para niños.", link: { label: "Apoyar", href: site.donations.school, external: true } },
            { title: "Zakat Al-Mal", body: "Entrega tu Zakat anual para destinatarios elegibles.", link: { label: "Dar Zakat", href: site.donations.zakat, external: true } },
            { title: "Iftar", body: "Patrocina o ayuda con una noche de iftar en Ramadan.", link: { label: "Apoyar", href: site.donations.iftar, external: true } },
            { title: "Patrocinar a un huérfano", body: "Apoya la iniciativa asociada con Alnur.", link: { label: "Visitar", href: site.donations.orphan, external: true } }
          ]
        },
        { eyebrow: "Apoyo constante", title: "Las pequeñas donaciones constantes sostienen la mezquita.", intro: "El sitio actual informa gastos mensuales de al menos $3,000. Un compromiso recurrente crea una base estable para la oración, el aprendizaje y el servicio.", links: [{ label: "Unirse al compromiso mensual", href: site.donations.pledge, external: true }], tone: "dark" },
        { eyebrow: "Otras formas", title: "Usa el método más fácil para ti.", cards: [
          { title: "Zelle", body: "502 614 6790" }, { title: "Cash App", body: "@AlnurMosque2" }, { title: "Venmo", body: "@alnurmosque" }, { title: "PayPal", body: "@alnurmosque" }, { title: "Tarjeta y Apple Pay", body: "Disponibles en la plataforma segura." }, { title: "En persona", body: "Dona en la mezquita, especialmente los viernes." }
        ] }
      ]
    },
    contact: {
      eyebrow: "Contacto y visita",
      title: "Ven a orar, aprender y conectar.",
      intro: "Encuentra Alnur en Louisville o elige la mejor forma de comunicarte.",
      primary: { label: "Cómo llegar", href: site.maps, external: true },
      secondary: { label: `Llamar al ${site.phoneDisplay}`, href: site.phoneHref },
      sections: [
        { eyebrow: "Visita Alnur", title: "Esperamos darte la bienvenida.", intro: "Contáctanos si es tu primera visita, necesitas ayuda de accesibilidad o tienes preguntas.", cards: [
          { title: "Dirección", body: "2815 South 4th Street\nLouisville, KY 40208", link: { label: "Abrir mapa", href: site.maps, external: true } },
          { title: "Teléfono", body: "Llama para preguntas urgentes, servicios u orientación.", link: { label: site.phoneDisplay, href: site.phoneHref } },
          { title: "Correo", body: "Escribe sobre programas, visitas, alianzas o preguntas generales.", link: { label: "Enviar correo", href: `mailto:${site.infoEmail}` } }
        ], tone: "soft" },
        { eyebrow: "Una respuesta humana y privada", title: "¿Pensando en aceptar el Islam o simplemente tienes curiosidad?", intro: "No necesitas saber qué decir. Haz tu pregunta, organiza una visita o solicita una conversación privada con un representante de confianza de Alnur. El chat se conectará después de revisar privacidad y notificaciones.", links: [
          { label: "Pregunta a Alnur", href: "#message" },
          { label: "Escribir a nuestro equipo", href: `mailto:${site.amineEmail}?subject=Pregunta%20privada%20sobre%20el%20Islam` }
        ], tone: "gold" },
        { eyebrow: "Elige el camino correcto", title: "Llega al equipo adecuado.", cards: [
          { title: "Pregunta general", body: "Programas, visitas, alianzas u otra consulta.", link: { label: "Escribir", href: `mailto:${site.infoEmail}?subject=Pregunta%20general` } },
          { title: "Comentarios", body: "Comparte consejos, ideas o inquietudes.", link: { label: "Abrir comentarios", href: "feedback" } },
          { title: "Solicitudes", body: "Encuentra el contacto para un servicio, programa o visita.", link: { label: "Ver opciones", href: "requests" } }
        ] },
        { eyebrow: "Oración del viernes", title: "La jutba comienza a la 1:10 PM.", intro: "La salah comienza a la 1:40 PM. Confirma el horario antes de viajar.", links: [{ label: "Ver horarios en vivo", href: "/es/#prayer" }], tone: "dark" }
      ]
    },
    resources: {
      eyebrow: "Recursos útiles",
      title: "Encuentra lo que necesitas rápidamente.",
      intro: "Oración, aprendizaje, servicios, formularios y formas de conectar con Alnur.",
      primary: { label: "Horarios de oración", href: "/es/#prayer" },
      secondary: { label: "Hacer una pregunta", href: "contact#message" },
      sections: [
        { eyebrow: "Acceso rápido", title: "Motivos comunes para visitar.", cards: [
          { title: "Horarios de oración", body: "Salah e iqamah diarios y calendario mensual.", link: { label: "Ver horarios", href: "/es/#prayer" } },
          { title: "Nuevos musulmanes", body: "Islam 101 los viernes a las 6:00 PM, abierto a todos.", link: { label: "Ver clase", href: "programs" } },
          { title: "Guía de bienvenida", body: "PDF en español sobre shahada, wudu, salah, tashahhud y Al-Fatihah.", link: { label: "Abrir guía", href: "/downloads/primeros-pasos-en-el-islam.pdf", external: true } },
          { title: "Aprendizaje infantil", body: "Dar ul Quran, Sprouts Academy y el programa de verano.", link: { label: "Ver programas", href: "programs" } },
          { title: "Comentarios", body: "Comparte una idea o inquietud.", link: { label: "Abrir", href: "feedback" } },
          { title: "Solicitudes", body: "Encuentra el contacto para servicios o visitas.", link: { label: "Ver opciones", href: "requests" } }
        ] },
        { eyebrow: "Servicios comunitarios", title: "Apoyo en momentos importantes.", cards: [
          { title: "Nikah", body: "Contacta la mezquita antes de hacer arreglos." }, { title: "Apoyo funerario", body: "Llama para recibir orientación oportuna." }, { title: "Biblioteca y salón", body: "Pregunta por los espacios disponibles." }, { title: "Acercamiento", body: "Coordina visitas y alianzas comunitarias." }
        ], links: [{ label: "Ver servicios", href: "services" }, { label: "Contactar Alnur", href: "contact" }] },
        { eyebrow: "Calendario mensual", title: "Mantén cerca el horario de salah.", intro: "El calendario de Masjidal se actualiza junto con el horario en vivo.", links: [{ label: "Abrir calendario", href: site.masjidalMonthly, external: true }], tone: "dark" }
      ]
    },
    "past-events": {
      eyebrow: "Eventos pasados", title: "Momentos que vale la pena recordar.", intro: "Comidas, lecciones, programas juveniles y reuniones que muestran la vida en Alnur.",
      primary: { label: "Eventos actuales", href: "events" }, secondary: { label: "Ver grabaciones", href: site.youtube, external: true },
      sections: [
        { eyebrow: "Vida en Alnur", title: "Aprendizaje y comunidad en acción.", intro: "Las fotos aprobadas se conservan en esta versión local, pendientes de la revisión final de derechos.", cards: [
          { title: "Reunión comunitaria", body: "Familias y vecinos alrededor de la fe y el servicio." }, { title: "Comida comunitaria", body: "Compartiendo alimentos y fortaleciendo relaciones." }, { title: "Programas infantiles", body: "Niños construyendo conocimiento y pertenencia." }, { title: "Halaqa semanal", body: "Recordatorios y aprendizaje constante." }, { title: "Jóvenes", body: "Programas que conectan a los jóvenes con la mezquita." }
        ] },
        { eyebrow: "Archivo", title: "Aprendizaje y acercamiento del pasado.", cards: [
          { title: "Curso de soporte vital básico", body: "Educación de seguridad y práctica comunitaria." }, { title: "Curso profundo sobre Palestina", body: "Serie de aprendizaje y conversación comunitaria." }, { title: "Jornada de puertas abiertas", body: "Un evento de bienvenida para vecinos y visitantes." }
        ], links: [{ label: "Visitar YouTube", href: site.youtube, external: true }], tone: "soft" }
      ]
    },
    requests: {
      eyebrow: "Reservas y solicitudes", title: "Empieza con el contacto correcto.", intro: "No hay citas formales disponibles en línea. Usa estas opciones para servicios, programas o visitas.",
      primary: { label: "Enviar solicitud", href: `mailto:${site.infoEmail}?subject=Solicitud%20para%20Alnur` }, secondary: { label: "Llamar", href: site.phoneHref },
      sections: [
        { eyebrow: "Estado actual", title: "No hay nada disponible para reservar en línea.", intro: "Estas opciones ofrecen próximos pasos útiles.", tone: "gold" },
        { eyebrow: "¿Qué necesitas?", title: "Llega rápidamente al lugar correcto.", cards: [
          { title: "Solicitud de Nikah", body: "Revisa el formulario del condado y contacta la mezquita.", link: { label: "Ver requisitos", href: "services" } },
          { title: "Apoyo funerario", body: "Para una necesidad urgente, llama directamente.", link: { label: site.phoneDisplay, href: site.phoneHref } },
          { title: "Pregunta sobre programa", body: "Pregunta por inscripción, horarios y disponibilidad.", link: { label: "Enviar correo", href: `mailto:${site.infoEmail}?subject=Pregunta%20sobre%20programa` } },
          { title: "Visita o alianza", body: "Coordina una visita o conversación comunitaria.", link: { label: "Enviar correo", href: `mailto:${site.infoEmail}?subject=Visita%20o%20alianza` } }
        ] }
      ]
    },
    feedback: {
      eyebrow: "Comentarios y sugerencias", title: "Ayuda a Alnur a servir mejor.", intro: "Agradecemos consejos sinceros, ideas, inquietudes y sugerencias para beneficiar a la comunidad.",
      primary: { label: "Enviar comentarios", href: `mailto:${site.infoEmail}?subject=Comentarios%20para%20Alnur` }, secondary: { label: "Contactar Alnur", href: "contact" },
      sections: [{ eyebrow: "Comparte tu opinión", title: "Tus comentarios considerados importan.", intro: "Hasta que se conecte el chat aprobado, se abrirá tu aplicación de correo para revisar el mensaje antes de enviarlo.", links: [{ label: "Preparar correo", href: `mailto:${site.infoEmail}?subject=Comentarios%20para%20Alnur` }], tone: "soft" }]
    }
  }
};
