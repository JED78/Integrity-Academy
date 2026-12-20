export type QuizOptionInput = {
  text: string;
  correct: boolean;
  feedback?: string;
};

export type ModuleQuestionInput = {
  moduleId: string;
  prompt: string;
  explanation: string;
  options: QuizOptionInput[];
};

export const MODULE_QUESTIONS: ModuleQuestionInput[] = [
  {
    moduleId: "IA-MOD-01",
    prompt:
      "Según la norma general, ¿qué debe evitar si otra persona no podría hacer algo legítimamente?",
    explanation:
      "La norma general prohíbe pedir, permitir o encubrir que otra persona haga algo que usted no podría hacer legítimamente.",
    options: [
      {
        text: "Pedirle, permitirle o encubrir que otra persona realice algo que usted no podría hacer legítimamente.",
        correct: true,
        feedback: "Está expresamente prohibido por la norma general del módulo.",
      },
      {
        text: "Pedirle a un compañero que lo haga si él acepta voluntariamente.",
        correct: false,
        feedback: "El consentimiento del compañero no legitima la acción.",
      },
      {
        text: "Hacerlo solo si un supervisor lo autoriza verbalmente.",
        correct: false,
        feedback: "Una autorización verbal no convierte lo ilegítimo en legítimo.",
      },
      {
        text: "Realizarlo y documentarlo después por los canales aprobados.",
        correct: false,
        feedback: "Documentar después no justifica realizar algo que no es legítimo.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-01",
    prompt:
      "Un responsable le pide cerrar una tarea como completada, pero falta una comprobación obligatoria. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica que el plazo no justifica falsear el estado de la tarea; debe explicar qué control falta.",
    options: [
      {
        text: "No marcar la tarea como finalizada, explicar qué control falta y solicitar una fecha realista.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Marcarla como completada y completar la comprobación después.",
        correct: false,
        feedback: "Supondría falsear el estado de la tarea.",
      },
      {
        text: "Pedirle al responsable que lo haga por usted.",
        correct: false,
        feedback: "No exime de la responsabilidad de no falsear el estado.",
      },
      {
        text: "Dejar la tarea pendiente sin informar a nadie.",
        correct: false,
        feedback: "No comunica el problema ni busca una solución.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-01",
    prompt:
      "Si al aplicar la prueba práctica de integridad alguna respuesta genera dudas, ¿qué debe hacer con una decisión no urgente?",
    explanation:
      "El módulo establece que, si alguna respuesta genera dudas, se debe detener la decisión no urgente y consultar al responsable designado.",
    options: [
      {
        text: "Detener la decisión y consultar al responsable designado.",
        correct: true,
        feedback: "Coincide con la instrucción del módulo ante dudas en la prueba práctica.",
      },
      {
        text: "Continuar y justificar la decisión después.",
        correct: false,
        feedback: "Ignorar las dudas va contra la prueba práctica de integridad.",
      },
      {
        text: "Consultar solo a un compañero de confianza.",
        correct: false,
        feedback: "La consulta debe ser al responsable designado, no solo a un compañero.",
      },
      {
        text: "Aplicarla de todos modos si es urgente.",
        correct: false,
        feedback: "La prueba aplica a decisiones no urgentes; la urgencia no elimina las dudas.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-02",
    prompt: "Según el método de decisión, ¿cuál es el primer paso al evaluar una opción?",
    explanation:
      "El primer paso del método es definir el hecho, separando hechos comprobados de hipótesis y opiniones.",
    options: [
      {
        text: "Definir el hecho: separar hechos comprobados, hipótesis y opiniones.",
        correct: true,
        feedback: "Es el paso 1 del método de decisión del módulo.",
      },
      {
        text: "Elegir y justificar la opción inmediatamente.",
        correct: false,
        feedback: "Es el paso 6, no el primero.",
      },
      {
        text: "Consultar solo al aprobador de la decisión.",
        correct: false,
        feedback: "No sustituye la definición del hecho ni el método completo.",
      },
      {
        text: "Generar alternativas sin analizar los hechos.",
        correct: false,
        feedback: "Las alternativas se generan después de definir el hecho e identificar afectados.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-02",
    prompt:
      "Un proveedor ofrece entregar antes si se omite una prueba de aceptación. ¿Cuál es la respuesta adecuada?",
    explanation:
      "El caso práctico indica que la aceptación solo puede producirse tras completar controles y autorizaciones válidos.",
    options: [
      {
        text: "No aceptar la omisión; evaluar alternativas logísticas y consultar a Calidad/Operaciones.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Aceptar la omisión si el proveedor se responsabiliza por escrito.",
        correct: false,
        feedback: "No se puede omitir una prueba de aceptación obligatoria.",
      },
      {
        text: "Aceptar solo si el cliente lo autoriza.",
        correct: false,
        feedback: "La omisión de controles no se resuelve con la autorización del cliente.",
      },
      {
        text: "Omitir la prueba y documentar que se realizó.",
        correct: false,
        feedback: "Supondría falsear que se completó un control obligatorio.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-02",
    prompt: "¿Qué debe incluir el registro de decisión según el módulo?",
    explanation:
      "El módulo indica documentar fecha, asunto, hechos conocidos, opciones, riesgos, consultas, aprobador y resultado, sin datos personales innecesarios.",
    options: [
      {
        text: "Fecha, asunto, hechos conocidos, opciones, riesgos, consultas, aprobador y resultado.",
        correct: true,
        feedback: "Coincide con la sección de registro de decisión del módulo.",
      },
      {
        text: "Solo el resultado final y la fecha de la decisión.",
        correct: false,
        feedback: "Es insuficiente; falta el resto de elementos requeridos.",
      },
      {
        text: "Los datos personales de todas las personas involucradas.",
        correct: false,
        feedback: "El módulo advierte no incluir datos personales innecesarios.",
      },
      {
        text: "Solo las opciones que se rechazaron.",
        correct: false,
        feedback: "Debe documentar todas las opciones consideradas, no solo las rechazadas.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-03",
    prompt: "¿Cuándo debe comunicar un posible conflicto de intereses?",
    explanation:
      "La regla de conducta indica comunicar la situación aunque no esté seguro de que exista un conflicto.",
    options: [
      {
        text: "Antes de intervenir en la decisión, incluso si no está seguro de que exista el conflicto.",
        correct: true,
        feedback: "Coincide con la regla de conducta del módulo.",
      },
      {
        text: "Solo cuando el conflicto sea real y esté probado.",
        correct: false,
        feedback: "Debe comunicarse también los conflictos potenciales y aparentes.",
      },
      {
        text: "Después de participar en la evaluación.",
        correct: false,
        feedback: "La comunicación debe ser previa a intervenir en la decisión.",
      },
      {
        text: "Nunca, si usted puede ser imparcial.",
        correct: false,
        feedback: "«Puedo ser imparcial» es una señal de alerta, no una razón para no declarar.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-03",
    prompt:
      "Su pareja trabaja para una empresa que participa en una licitación que usted coordina. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica declarar la relación de inmediato y apartarse hasta recibir instrucciones formales.",
    options: [
      {
        text: "Declarar la relación de inmediato y apartarse de la preparación, evaluación y adjudicación hasta recibir instrucciones formales.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Declararlo pero continuar coordinando la licitación.",
        correct: false,
        feedback: "Debe apartarse de la decisión afectada mientras se determina la medida.",
      },
      {
        text: "Ocultarlo para no retrasar el proceso.",
        correct: false,
        feedback: "Ocultar una relación relevante es una conducta prohibida.",
      },
      {
        text: "Pedirle a su pareja que se retire de la empresa.",
        correct: false,
        feedback: "No es la respuesta indicada en el módulo; lo clave es declarar y apartarse.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-03",
    prompt:
      "Mientras se determina la medida adecuada para un conflicto, ¿qué debe evitar hacer?",
    explanation:
      "Las reglas de conducta prohíben participar en la evaluación, negociación, aprobación o pago mientras se determina la medida.",
    options: [
      {
        text: "Participar en la evaluación, negociación, aprobación o pago de la decisión afectada.",
        correct: true,
        feedback: "Está prohibido mientras se determina la medida adecuada.",
      },
      {
        text: "Comunicar la situación por el canal interno designado.",
        correct: false,
        feedback: "Es una conducta esperada, no algo que evitar.",
      },
      {
        text: "Esperar una evaluación independiente.",
        correct: false,
        feedback: "Es parte del procedimiento del módulo.",
      },
      {
        text: "Actualizar la declaración si cambian las circunstancias.",
        correct: false,
        feedback: "Es un paso del procedimiento, no una conducta prohibida.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-04",
    prompt: "¿A qué sectores se aplica la prohibición de soborno del módulo?",
    explanation:
      "La norma general establece que la prohibición se aplica tanto al sector público como al privado.",
    options: [
      {
        text: "Tanto al sector público como al privado.",
        correct: true,
        feedback: "Coincide con la norma general del módulo.",
      },
      {
        text: "Solo al sector público.",
        correct: false,
        feedback: "La prohibición no se limita al sector público.",
      },
      {
        text: "Solo al sector privado.",
        correct: false,
        feedback: "La prohibición no se limita al sector privado.",
      },
      {
        text: "Solo a contratos internacionales.",
        correct: false,
        feedback: "Se aplica a todas las decisiones comerciales o administrativas, no solo internacionales.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-04",
    prompt:
      "Un consultor pide una comisión extraordinaria y afirma que tiene contactos que garantizarán la adjudicación. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica no aceptar la propuesta y remitir el caso a revisión de terceros y Cumplimiento.",
    options: [
      {
        text: "No aceptar la propuesta; solicitar alcance, entregables y justificación comercial, y remitir el caso a Cumplimiento.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Aceptar la comisión si los contactos son reales.",
        correct: false,
        feedback: "Tener contactos no justifica una comisión extraordinaria para influir en la adjudicación.",
      },
      {
        text: "Negociar una comisión menor.",
        correct: false,
        feedback: "Seguiría siendo una ventaja indebida para influir en la decisión.",
      },
      {
        text: "Aceptarla solo si se paga a través de un tercero.",
        correct: false,
        feedback: "Pagar a través de un tercero no elimina la prohibición de soborno.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-04",
    prompt: "¿Cuál es un control obligatorio para pagos a terceros según el módulo?",
    explanation:
      "Los controles obligatorios incluyen rechazar pagos a cuentas de terceros no vinculados sin justificación y aprobación, y no fraccionar pagos ni realizar pagos de facilitación.",
    options: [
      {
        text: "Rechazar pagos a cuentas de terceros no vinculados sin justificación y aprobación.",
        correct: true,
        feedback: "Es uno de los controles obligatorios del módulo.",
      },
      {
        text: "Fraccionar pagos para eludir límites de control.",
        correct: false,
        feedback: "Está expresamente prohibido.",
      },
      {
        text: "Realizar pagos de facilitación si hay prisa.",
        correct: false,
        feedback: "Está prohibido realizar pagos de facilitación.",
      },
      {
        text: "Pagar a cuentas personales del contratista.",
        correct: false,
        feedback: "No está entre los controles obligatorios y puede ser irregular.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-05",
    prompt: "¿Qué condición debe cumplir una cortesía para ser legítima según el módulo?",
    explanation:
      "La norma general establece que solo pueden ofrecerse o aceptarse cortesías legítimas, moderadas, ocasionales, transparentes y permitidas.",
    options: [
      {
        text: "Ser moderada, ocasional, transparente y permitida por la ley y las reglas de todas las partes.",
        correct: true,
        feedback: "Coincide con la norma general del módulo.",
      },
      {
        text: "Ser entregada en secreto para evitar malentendidos.",
        correct: false,
        feedback: "Los regalos secretos están prohibidos.",
      },
      {
        text: "Ser de lujo si es para un cliente importante.",
        correct: false,
        feedback: "Las invitaciones excesivas o de lujo están prohibidas.",
      },
      {
        text: "Ir acompañada de una decisión preferente a cambio.",
        correct: false,
        feedback: "Nunca deben intercambiarse por una decisión o trato preferente.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-05",
    prompt:
      "Un proveedor invita a un viaje de ocio justo antes de adjudicarle un contrato. ¿Cuál es la respuesta adecuada?",
    explanation:
      "El caso práctico indica rechazar la invitación, informar al responsable de compras y declarar el ofrecimiento.",
    options: [
      {
        text: "Rechazar la invitación, informar al responsable de compras y declarar el ofrecimiento.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Aceptar si no afecta la decisión de adjudicación.",
        correct: false,
        feedback: "Una invitación de lujo de un licitador es una señal de alerta.",
      },
      {
        text: "Aceptar y declararlo después de la adjudicación.",
        correct: false,
        feedback: "Debe rechazarse antes de la decisión, no declararse después.",
      },
      {
        text: "Aceptar solo si es de bajo valor.",
        correct: false,
        feedback: "Se trata de un viaje de ocio de un licitador, no de una cortesía ocasional y moderada.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-05",
    prompt: "¿Cuál de las siguientes está prohibido como cortesía según el módulo?",
    explanation:
      "Las prohibiciones incluyen dinero en efectivo o equivalentes salvo excepciones expresamente aprobadas por política.",
    options: [
      {
        text: "Dinero en efectivo o equivalentes, salvo excepciones expresamente aprobadas por política.",
        correct: true,
        feedback: "Está expresamente prohibido salvo excepciones aprobadas.",
      },
      {
        text: "Invitaciones ocasionales con agenda profesional.",
        correct: false,
        feedback: "Pueden ser legítimas si cumplen las condiciones del módulo.",
      },
      {
        text: "Regalos moderados entregados abiertamente.",
        correct: false,
        feedback: "Pueden ser legítimas si cumplen las condiciones del módulo.",
      },
      {
        text: "Comidas de trabajo autorizadas previamente.",
        correct: false,
        feedback: "Pueden ser legítimas si cuentan con la aprobación previa.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-06",
    prompt: "¿Cuál es la regla general para acceder a información según el módulo?",
    explanation:
      "La norma general limita el acceso a la información necesaria para una función legítima y su uso al propósito autorizado.",
    options: [
      {
        text: "Acceder únicamente a la información que necesita para una función legítima y usarla para el propósito autorizado.",
        correct: true,
        feedback: "Coincide con la norma general del módulo.",
      },
      {
        text: "Acceder a toda la información interna por curiosidad profesional.",
        correct: false,
        feedback: "Debe acceder solo a lo necesario para una función legítima.",
      },
      {
        text: "Compartir información confidencial con cualquier compañero.",
        correct: false,
        feedback: "Solo debe compartirse con destinatarios autorizados y por canales aprobados.",
      },
      {
        text: "Usar información de clientes para fines distintos si beneficia al negocio.",
        correct: false,
        feedback: "Está prohibido usar información para fines distintos de los autorizados.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-06",
    prompt:
      "Un compañero solicita una hoja con datos personales completos para una presentación general. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica preguntar qué campos son imprescindibles y ofrecer datos agregados o anonimizados si bastan para la finalidad.",
    options: [
      {
        text: "Preguntar qué campos son imprescindibles y ofrecer datos agregados o anonimizados si bastan.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Entregar la hoja completa para no retrasar la presentación.",
        correct: false,
        feedback: "No minimiza los datos ni respeta el principio de finalidad.",
      },
      {
        text: "Negarse sin ofrecer alternativas.",
        correct: false,
        feedback: "El módulo sugiere ofrecer datos agregados o anonimizados si bastan.",
      },
      {
        text: "Entregar solo los nombres sin apellidos.",
        correct: false,
        feedback: "No se sabe si es suficiente; debe preguntar qué campos son imprescindibles.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-06",
    prompt: "Ante una pérdida, acceso indebido o envío erróneo de información, ¿qué debe hacer?",
    explanation:
      "La sección de incidentes indica notificar inmediatamente por el canal de seguridad/privacidad, sin ocultarlo ni borrar evidencias.",
    options: [
      {
        text: "Notificarlo inmediatamente por el canal de seguridad/privacidad, sin ocultarlo ni borrar evidencias.",
        correct: true,
        feedback: "Coincide con la sección de incidentes del módulo.",
      },
      {
        text: "Intentar resolverlo en privado antes de notificar.",
        correct: false,
        feedback: "Debe notificarse inmediatamente por el canal establecido.",
      },
      {
        text: "Borrar los registros para eliminar evidencias.",
        correct: false,
        feedback: "Está expresamente prohibido borrar evidencias.",
      },
      {
        text: "Esperar a que alguien lo descubra.",
        correct: false,
        feedback: "Debe notificarlo usted mismo sin demora.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-07",
    prompt:
      "¿Qué debe hacer si recibe un mensaje urgente que pide credenciales o un cambio de cuenta bancaria?",
    explanation:
      "La sección de phishing e ingeniería social indica desconfiar de esos mensajes y confirmar mediante un canal independiente conocido.",
    options: [
      {
        text: "Desconfiar y confirmar la solicitud mediante un canal independiente conocido.",
        correct: true,
        feedback: "Coincide con la sección de phishing e ingeniería social del módulo.",
      },
      {
        text: "Proporcionar las credenciales por la urgencia del mensaje.",
        correct: false,
        feedback: "Nunca se debe compartir credenciales ni códigos de verificación.",
      },
      {
        text: "Cambiar la cuenta bancaria inmediatamente.",
        correct: false,
        feedback: "Primero debe verificar la solicitud por un canal independiente.",
      },
      {
        text: "Responder al mismo mensaje pidiendo más detalles.",
        correct: false,
        feedback: "No debe interactuar con el mensaje sospechoso; debe usar otro canal.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-07",
    prompt:
      "Recibe un correo del supuesto director financiero que pide pagar urgentemente una factura con una nueva cuenta. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica no pagar ni responder, verificar por un segundo canal y activar el procedimiento antifraude.",
    options: [
      {
        text: "No pagar ni responder; verificar el cambio con un contacto conocido mediante un segundo canal y activar el procedimiento antifraude.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Pagar inmediatamente para evitar demoras.",
        correct: false,
        feedback: "Es una posible suplantación; no se debe pagar sin verificar.",
      },
      {
        text: "Responder al correo confirmando la nueva cuenta.",
        correct: false,
        feedback: "No debe responder al correo sospechoso.",
      },
      {
        text: "Pagar la mitad y consultar después.",
        correct: false,
        feedback: "No se debe realizar ningún pago sin verificar el cambio de cuenta.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-07",
    prompt: "¿Cuál es una práctica obligatoria de ciberseguridad según el módulo?",
    explanation:
      "Las prácticas obligatorias incluyen contraseñas únicas y robustas con gestor aprobado; se prohíbe compartir credenciales y conectar dispositivos desconocidos.",
    options: [
      {
        text: "Usar contraseñas únicas y robustas y un gestor aprobado.",
        correct: true,
        feedback: "Es una de las prácticas obligatorias del módulo.",
      },
      {
        text: "Compartir credenciales con el equipo para agilizar el trabajo.",
        correct: false,
        feedback: "Está prohibido compartir credenciales.",
      },
      {
        text: "Conectar memorias USB no autorizadas si son útiles.",
        correct: false,
        feedback: "Está prohibido conectar dispositivos USB no autorizados.",
      },
      {
        text: "Usar redes públicas sin restricciones.",
        correct: false,
        feedback: "Se debe evitar redes públicas o usar mecanismos corporativos aprobados.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-08",
    prompt: "¿Qué conducta está prohibida con competidores según el módulo?",
    explanation:
      "Las conductas prohibidas incluyen fijar precios o componentes de precios con competidores.",
    options: [
      {
        text: "Fijar precios o componentes de precios con competidores.",
        correct: true,
        feedback: "Está expresamente prohibido como conducta colusoria.",
      },
      {
        text: "Competir por mérito, calidad, precio, servicio e innovación.",
        correct: false,
        feedback: "Es la forma recomendada de competir, no una prohibición.",
      },
      {
        text: "Usar fuentes públicas para obtener información de mercado.",
        correct: false,
        feedback: "Está permitido usar fuentes públicas o métodos lícitos.",
      },
      {
        text: "Limitar las conversaciones en ferias a temas legítimos.",
        correct: false,
        feedback: "Es una conducta esperada en contactos con competidores.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-08",
    prompt:
      "En una reunión sectorial alguien propone que las empresas dejen de competir por determinados clientes. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica rechazar la propuesta, no participar, abandonar si continúa y comunicar el incidente a Legal/Cumplimiento.",
    options: [
      {
        text: "Rechazar la propuesta, no participar en el debate, abandonar la reunión si continúa y comunicarlo a Legal/Cumplimiento.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Aceptar la propuesta para evitar conflictos.",
        correct: false,
        feedback: "Supondría repartir clientes, una conducta prohibida.",
      },
      {
        text: "Participar en el debate sin comprometerse.",
        correct: false,
        feedback: "Debe objetar claramente y no participar en el debate sensible.",
      },
      {
        text: "Informar solo si otras empresas aceptan.",
        correct: false,
        feedback: "Debe comunicar el incidente independientemente de lo que hagan otros.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-08",
    prompt: "¿Qué tipo de información de competidores se puede utilizar según el módulo?",
    explanation:
      "El módulo indica utilizar fuentes públicas o métodos lícitos y no aceptar información obtenida de forma indebida.",
    options: [
      {
        text: "Información de fuentes públicas o métodos lícitos.",
        correct: true,
        feedback: "Coincide con la sección de información de competidores del módulo.",
      },
      {
        text: "Documentos confidenciales solicitados a un competidor.",
        correct: false,
        feedback: "Está prohibido solicitar documentos confidenciales.",
      },
      {
        text: "Información que razonablemente parece obtenida de forma indebida.",
        correct: false,
        feedback: "No debe aceptarse información que parezca obtenida de forma indebida.",
      },
      {
        text: "Secretos comerciales de terceros sin autorización.",
        correct: false,
        feedback: "Está prohibido obtener o utilizar secretos comerciales sin autorización.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-09",
    prompt: "¿Qué se debe evaluar en la debida diligencia de un tercero según el módulo?",
    explanation:
      "La sección de debida diligencia detalla qué evaluar según el riesgo, como identidad, titularidad real, reputación y sanciones.",
    options: [
      {
        text: "Identidad, titularidad real, estructura de control, reputación, sanciones, prácticas laborales y seguridad de la información, entre otros.",
        correct: true,
        feedback: "Coincide con los aspectos de la debida diligencia proporcional al riesgo.",
      },
      {
        text: "Solo la tarifa ofrecida por el tercero.",
        correct: false,
        feedback: "Es insuficiente; la debida diligencia cubre múltiples aspectos de riesgo.",
      },
      {
        text: "Solo la experiencia del tercero.",
        correct: false,
        feedback: "Es solo uno de varios aspectos a evaluar.",
      },
      {
        text: "Nada si el tercero es recomendado por un empleado.",
        correct: false,
        feedback: "La debida diligencia es obligatoria antes de iniciar la relación, independientemente de recomendaciones.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-09",
    prompt:
      "Un agente propone utilizar un subagente local que no quiere facilitar sus datos. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica no autorizar su participación ni pagos asociados y no continuar si no coopera.",
    options: [
      {
        text: "No autorizar su participación ni pagos asociados; solicitar información y evaluación formal, y no continuar si no coopera.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Autorizarlo con pagos condicionados a que coopere.",
        correct: false,
        feedback: "No se debe autorizar ni pagar si no facilita los datos.",
      },
      {
        text: "Aceptar que no facilite datos si el agente responde por él.",
        correct: false,
        feedback: "La falta de cooperación del subagente implica no continuar con la relación.",
      },
      {
        text: "Solicitar los datos usted mismo directamente al subagente.",
        correct: false,
        feedback: "El módulo no indica esta acción; lo clave es no autorizar ni pagar sin evaluación formal.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-09",
    prompt: "¿Qué se debe verificar antes de pagar a un tercero según la gestión contractual?",
    explanation:
      "La gestión contractual incluye verificar que los servicios se prestaron antes de pagar.",
    options: [
      {
        text: "Que los servicios se prestaron antes de pagar.",
        correct: true,
        feedback: "Es una regla de la gestión contractual del módulo.",
      },
      {
        text: "Que el tercero lo solicite por escrito.",
        correct: false,
        feedback: "La solicitud por escrito no sustituye la verificación de la prestación.",
      },
      {
        text: "Que el pago se haga a una cuenta ajena.",
        correct: false,
        feedback: "Los pagos a cuentas ajenas son una señal de alerta.",
      },
      {
        text: "Que el contrato esté por renovarse.",
        correct: false,
        feedback: "La renovación no es requisito para verificar el pago de servicios prestados.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-10",
    prompt: "¿Cómo deben registrarse las operaciones según el módulo?",
    explanation:
      "La norma general indica registrar las operaciones de forma completa, exacta, oportuna y con soporte suficiente.",
    options: [
      {
        text: "De forma completa, exacta, oportuna y con soporte suficiente.",
        correct: true,
        feedback: "Coincide con la norma general del módulo.",
      },
      {
        text: "De forma resumida si el volumen es grande.",
        correct: false,
        feedback: "El volumen no justifica registros incompletos o inexactos.",
      },
      {
        text: "Solo cuando haya una auditoría.",
        correct: false,
        feedback: "Los registros deben ser oportunos, no solo ante una auditoría.",
      },
      {
        text: "Con métricas ajustadas a los objetivos del periodo.",
        correct: false,
        feedback: "Alterar métricas para ajustarlas a objetivos está prohibido.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-10",
    prompt:
      "Se pide registrar como ingreso una venta que aún no cumple los criterios de reconocimiento. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica no realizar el asiento y consultar a Finanzas/Control Interno conforme a las normas contables aplicables.",
    options: [
      {
        text: "No realizar el asiento solicitado; consultar a Finanzas/Control Interno y documentar la conclusión.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Registrar el ingreso y corregirlo después.",
        correct: false,
        feedback: "Supondría registrar información que no refleja la realidad.",
      },
      {
        text: "Registrarlo como ingreso parcial.",
        correct: false,
        feedback: "Tampoco reflejaría fielmente la operación real.",
      },
      {
        text: "Pedir al solicitante que lo registre él mismo.",
        correct: false,
        feedback: "Debe negarse a realizar el asiento y consultar al área competente.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-10",
    prompt: "¿Qué está prohibido al registrar operaciones según el módulo?",
    explanation:
      "Las reglas de registro prohíben dividir operaciones para eludir límites de aprobación, entre otras conductas.",
    options: [
      {
        text: "Dividir operaciones para eludir límites de aprobación.",
        correct: true,
        feedback: "Está expresamente prohibido en las reglas de registro.",
      },
      {
        text: "Registrar la operación en el periodo y cuenta correctos.",
        correct: false,
        feedback: "Es una regla esperada, no una prohibición.",
      },
      {
        text: "Conservar facturas, contratos y aprobaciones.",
        correct: false,
        feedback: "Es una conducta esperada del módulo.",
      },
      {
        text: "Respetar los controles de doble aprobación y segregación de funciones.",
        correct: false,
        feedback: "Es una regla de registro del módulo.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-11",
    prompt: "¿Cuál es un ejemplo de mala conducta según el módulo?",
    explanation:
      "Los ejemplos de mala conducta incluyen falsificar gastos, horas, entregas o justificantes.",
    options: [
      {
        text: "Falsificar gastos, horas, entregas o justificantes.",
        correct: true,
        feedback: "Está listado como ejemplo de mala conducta en el módulo.",
      },
      {
        text: "Comunicar sospechas por el canal autorizado.",
        correct: false,
        feedback: "Es una conducta esperada, no mala conducta.",
      },
      {
        text: "Verificar cambios bancarios de forma independiente.",
        correct: false,
        feedback: "Es un control preventivo del módulo.",
      },
      {
        text: "Segregar funciones para pagos.",
        correct: false,
        feedback: "Es un control preventivo del módulo.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-11",
    prompt:
      "Detecta reembolsos repetidos con justificantes similares y datos inconsistentes. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica remitir la información al canal de control/auditoría sin acusar públicamente ni intentar acceder a cuentas ajenas.",
    options: [
      {
        text: "Remitir la información al canal de control/auditoría, sin acusar públicamente ni acceder a cuentas ajenas.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Acudir directamente a la persona sospechosa.",
        correct: false,
        feedback: "No se debe confrontar si puede comprometer la seguridad o la revisión.",
      },
      {
        text: "Acceder a cuentas ajenas para verificar.",
        correct: false,
        feedback: "Está prohibido intentar acceder a cuentas ajenas.",
      },
      {
        text: "Modificar los registros para corregir inconsistencias.",
        correct: false,
        feedback: "Está prohibido modificar ni eliminar registros.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-11",
    prompt: "¿Qué debe hacer al comunicar una sospecha de fraude según el módulo?",
    explanation:
      "La sección 'Cómo actuar' indica anotar hechos objetivos y comunicar por el canal autorizado, sin confrontar ni modificar registros.",
    options: [
      {
        text: "Anotar hechos objetivos (qué, cuándo y dónde) y comunicar la preocupación por un canal autorizado.",
        correct: true,
        feedback: "Coincide con los pasos de 'Cómo actuar' del módulo.",
      },
      {
        text: "Realizar su propia investigación antes de comunicar.",
        correct: false,
        feedback: "No necesita realizar una investigación por su cuenta.",
      },
      {
        text: "Confrontar a la persona sospechosa inmediatamente.",
        correct: false,
        feedback: "No se debe confrontar si puede comprometer la seguridad o la revisión.",
      },
      {
        text: "Eliminar registros que puedan comprometer la revisión.",
        correct: false,
        feedback: "Está prohibido modificar ni eliminar registros.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-12",
    prompt: "¿Qué conducta es inaceptable según el módulo?",
    explanation:
      "Las conductas inaceptables incluyen el acoso sexual o de cualquier otra naturaleza.",
    options: [
      {
        text: "El acoso sexual o de cualquier otra naturaleza.",
        correct: true,
        feedback: "Está listado como conducta inaceptable en el módulo.",
      },
      {
        text: "Escuchar y tratar las diferencias con respeto.",
        correct: false,
        feedback: "Es una conducta esperada, no inaceptable.",
      },
      {
        text: "Dar oportunidades de forma equitativa.",
        correct: false,
        feedback: "Es una conducta esperada, no inaceptable.",
      },
      {
        text: "Proteger a quien plantea una preocupación de buena fe.",
        correct: false,
        feedback: "Es una conducta esperada, no inaceptable.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-12",
    prompt:
      "En una reunión se hace un comentario humillante sobre el origen de una compañera. ¿Cuál es la respuesta adecuada?",
    explanation:
      "El caso práctico indica interrumpir con respeto si es seguro, dejar claro que no es apropiado y comunicar la situación si corresponde.",
    options: [
      {
        text: "Interrumpir con respeto si es seguro, dejar claro que no es apropiado y comunicar la situación si corresponde.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Ignorar el comentario para no crear tensión.",
        correct: false,
        feedback: "Permite que la conducta inapropiada continúe sin corrección.",
      },
      {
        text: "Unirse al comentario para no quedar mal.",
        correct: false,
        feedback: "Sería participar en una conducta inaceptable.",
      },
      {
        text: "Esperar a que la compañera lo denuncie.",
        correct: false,
        feedback: "Puede intervenir de forma segura o comunicar la situación si corresponde.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-12",
    prompt: "¿Qué debe hacer si es testigo de conductas inapropiadas en el trabajo?",
    explanation:
      "Las conductas esperadas incluyen intervenir de forma segura o comunicar conductas inapropiadas.",
    options: [
      {
        text: "Intervenir de forma segura o comunicar las conductas inapropiadas.",
        correct: true,
        feedback: "Coincide con las conductas esperadas del módulo.",
      },
      {
        text: "Guardar silencio para no involucrarse.",
        correct: false,
        feedback: "No cumple con el deber de intervenir o comunicar.",
      },
      {
        text: "Difundir el incidente entre compañeros.",
        correct: false,
        feedback: "No es una forma adecuada de actuar; debe usar los canales establecidos.",
      },
      {
        text: "Tomar represalias contra quien lo comunica.",
        correct: false,
        feedback: "Las represalias son una conducta inaceptable según el módulo.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-13",
    prompt: "¿Qué dice el módulo sobre plazos u objetivos productivos y la seguridad de las personas?",
    explanation:
      "La norma general establece que ningún plazo, coste o objetivo productivo justifica exponer a una persona a un riesgo no controlado.",
    options: [
      {
        text: "Ningún plazo, coste o objetivo productivo justifica exponer a una persona a un riesgo no controlado.",
        correct: true,
        feedback: "Coincide con la norma general del módulo.",
      },
      {
        text: "Los plazos urgentes justifican riesgos menores.",
        correct: false,
        feedback: "Ningún plazo justifica exponer a una persona a un riesgo no controlado.",
      },
      {
        text: "El objetivo productivo tiene prioridad sobre la seguridad.",
        correct: false,
        feedback: "La seguridad de las personas tiene prioridad sobre los objetivos productivos.",
      },
      {
        text: "Se puede exponer a riesgo si el trabajador lo acepta.",
        correct: false,
        feedback: "La aceptación del trabajador no justifica un riesgo no controlado.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-13",
    prompt:
      "Una máquina presenta una protección defectuosa, pero hay un pedido urgente. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica no operar la máquina, señalizar y comunicar la anomalía, y solicitar reparación y autorización antes de reanudar.",
    options: [
      {
        text: "No operar la máquina; señalizar, comunicar la anomalía, solicitar reparación y autorización antes de reanudar.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Operarla con cuidado para cumplir el pedido.",
        correct: false,
        feedback: "No se debe operar una máquina con protección defectuosa.",
      },
      {
        text: "Retirar la protección para trabajar más rápido.",
        correct: false,
        feedback: "Aumentaría el riesgo y está prohibido retirar protecciones.",
      },
      {
        text: "Operarla solo si el supervisor lo ordena verbalmente.",
        correct: false,
        feedback: "Una orden verbal no justifica operar en condiciones inseguras.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-13",
    prompt: "¿Qué debe hacer si no entiende el riesgo de una tarea o faltan controles?",
    explanation:
      "Las responsabilidades individuales indican detener una tarea si no se entiende el riesgo o faltan controles.",
    options: [
      {
        text: "Detener la tarea.",
        correct: true,
        feedback: "Coincide con las responsabilidades individuales del módulo.",
      },
      {
        text: "Continuar con precaución.",
        correct: false,
        feedback: "Debe detener la tarea si no entiende el riesgo o faltan controles.",
      },
      {
        text: "Pedirle a un compañero que la haga.",
        correct: false,
        feedback: "No transfiere la obligación de detener la tarea ante un riesgo no entendido.",
      },
      {
        text: "Informar solo si ocurre un incidente.",
        correct: false,
        feedback: "Debe detener la tarea antes de que ocurra un incidente.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-14",
    prompt: "¿Cuál es una conducta esperada en materia ambiental según el módulo?",
    explanation:
      "Las conductas esperadas incluyen gestionar correctamente los residuos y las sustancias peligrosas.",
    options: [
      {
        text: "Separar, almacenar, transportar y eliminar residuos correctamente.",
        correct: true,
        feedback: "Es una de las conductas esperadas del módulo.",
      },
      {
        text: "Mezclar residuos peligrosos para ahorrar espacio.",
        correct: false,
        feedback: "Los residuos peligrosos deben gestionarse por separado y correctamente.",
      },
      {
        text: "Ocultar vertidos menores.",
        correct: false,
        feedback: "Ocultar incidentes ambientales es una señal de alerta y está prohibido.",
      },
      {
        text: "Usar cualquier sustancia sin etiquetado.",
        correct: false,
        feedback: "Las sustancias peligrosas requieren fichas, etiquetado y controles adecuados.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-14",
    prompt:
      "Observa un derrame pequeño cerca de un desagüe y no sabe qué sustancia es. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica evitar contacto, impedir el acceso si es seguro, avisar al personal formado y seguir el plan de emergencia sin improvisar.",
    options: [
      {
        text: "Evitar el contacto, impedir el acceso si es seguro, avisar al personal formado y seguir el plan de emergencia.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Limpiar el derrame usted mismo inmediatamente.",
        correct: false,
        feedback: "No se debe improvisar una limpieza sin saber la sustancia.",
      },
      {
        text: "Ignorarlo por ser pequeño.",
        correct: false,
        feedback: "Cualquier derrame cerca de un desagüe debe comunicarse y gestionarse.",
      },
      {
        text: "Verter agua para diluir la sustancia.",
        correct: false,
        feedback: "Podría agravar el impacto; no se debe improvisar.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-14",
    prompt: "¿Qué está prohibido al actuar ante un incidente ambiental según el módulo?",
    explanation:
      "La sección 'Cómo actuar' prohíbe eliminar residuos ni alterar mediciones para ocultar el hecho.",
    options: [
      {
        text: "Eliminar residuos ni alterar mediciones para ocultar el hecho.",
        correct: true,
        feedback: "Está expresamente prohibido en la sección 'Cómo actuar'.",
      },
      {
        text: "Registrar el incidente con datos objetivos.",
        correct: false,
        feedback: "Es una conducta esperada, no una prohibición.",
      },
      {
        text: "Avisar al responsable ambiental y a emergencias.",
        correct: false,
        feedback: "Es una conducta esperada del módulo.",
      },
      {
        text: "Detener la actividad si existe riesgo inmediato.",
        correct: false,
        feedback: "Es una conducta esperada del módulo.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-15",
    prompt: "¿Qué conductas no se toleran según el módulo?",
    explanation:
      "La norma general establece no tolerar trabajo forzoso, trabajo infantil ilegal, trata, violencia, discriminación ni condiciones laborales abusivas.",
    options: [
      {
        text: "Trabajo forzoso, trabajo infantil ilegal, trata, violencia, discriminación ni condiciones laborales abusivas.",
        correct: true,
        feedback: "Coincide con la norma general del módulo.",
      },
      {
        text: "Trabajo infantil ilegal solo en países donde esté permitido.",
        correct: false,
        feedback: "No se tolera el trabajo infantil ilegal independientemente del país.",
      },
      {
        text: "Condiciones laborales abusivas si son temporales.",
        correct: false,
        feedback: "No se toleran las condiciones laborales abusivas.",
      },
      {
        text: "Discriminación por motivos de rendimiento.",
        correct: false,
        feedback: "El módulo prohíbe la discriminación; el rendimiento es un criterio objetivo válido para decisiones laborales.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-15",
    prompt:
      "En una visita a un proveedor se observan indicios de que trabajadores no pueden conservar sus documentos personales. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica comunicar la señal de alerta y solicitar evaluación de riesgo, sin ignorar el indicio por tratarse de un proveedor externo.",
    options: [
      {
        text: "Comunicar la señal de alerta por el canal especializado y solicitar evaluación de riesgo; no ignorar el indicio por tratarse de un proveedor externo.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Pedir directamente los documentos a los trabajadores.",
        correct: false,
        feedback: "No se deben realizar investigaciones directas ni confrontar.",
      },
      {
        text: "Ignorar el indicio porque el proveedor es externo.",
        correct: false,
        feedback: "No se debe ignorar el indicio por tratarse de un proveedor externo.",
      },
      {
        text: "Confrontar al responsable del proveedor.",
        correct: false,
        feedback: "No se debe confrontar a presuntos responsables.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-15",
    prompt: "¿Qué debe evitar al detectar indicios de vulneración de derechos humanos?",
    explanation:
      "La sección 'Cómo actuar' indica no realizar investigaciones directas ni confrontar a presuntos responsables.",
    options: [
      {
        text: "Realizar investigaciones directas ni confrontar a presuntos responsables.",
        correct: true,
        feedback: "Está expresamente indicado que se debe evitar.",
      },
      {
        text: "Priorizar la seguridad de las posibles víctimas.",
        correct: false,
        feedback: "Es una conducta esperada del módulo.",
      },
      {
        text: "Comunicar los indicios a Cumplimiento o RR. HH.",
        correct: false,
        feedback: "Es una conducta esperada del módulo.",
      },
      {
        text: "Registrar hechos observables sin datos sensibles innecesarios.",
        correct: false,
        feedback: "Es una conducta esperada del módulo.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-16",
    prompt: "¿Qué está prohibido en relaciones con el sector público según el módulo?",
    explanation:
      "Las reglas de conducta prohíben ofrecer beneficios a funcionarios para influir en sus funciones.",
    options: [
      {
        text: "Ofrecer beneficios a funcionarios o personas cercanas para influir en sus funciones.",
        correct: true,
        feedback: "Está expresamente prohibido en las reglas de conducta.",
      },
      {
        text: "Identificar si el cliente es una entidad pública.",
        correct: false,
        feedback: "Es una regla de conducta esperada, no una prohibición.",
      },
      {
        text: "Presentar ofertas completas, exactas y autorizadas.",
        correct: false,
        feedback: "Es una regla de conducta esperada, no una prohibición.",
      },
      {
        text: "Revisar requisitos de licitación y elegibilidad.",
        correct: false,
        feedback: "Es una regla de conducta esperada, no una prohibición.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-16",
    prompt: "Un antiguo funcionario ofrece información interna sobre una licitación. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica no aceptar ni usar la información, consultar a Legal/Cumplimiento y documentar el contacto.",
    options: [
      {
        text: "No aceptar ni usar esa información; consultar a Legal/Cumplimiento y documentar el contacto.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Aceptar la información y usarla en la oferta.",
        correct: false,
        feedback: "No se debe aceptar ni usar información no pública de una licitación.",
      },
      {
        text: "Aceptarla solo si no se paga por ella.",
        correct: false,
        feedback: "No se debe aceptar información confidencial de una licitación, sea gratuita o no.",
      },
      {
        text: "Usarla internamente sin compartirla.",
        correct: false,
        feedback: "Ni siquiera se debe usar internamente; debe consultar a Legal/Cumplimiento.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-16",
    prompt: "¿Qué no se debe hacer con información de una licitación pública según el módulo?",
    explanation:
      "Las reglas de conducta prohíben solicitar ni aceptar información confidencial de una licitación.",
    options: [
      {
        text: "Solicitar ni aceptar información confidencial de una licitación.",
        correct: true,
        feedback: "Está expresamente prohibido en las reglas de conducta.",
      },
      {
        text: "Presentar ofertas completas, exactas y autorizadas.",
        correct: false,
        feedback: "Es una regla de conducta esperada, no una prohibición.",
      },
      {
        text: "Revisar requisitos de elegibilidad.",
        correct: false,
        feedback: "Es una regla de conducta esperada, no una prohibición.",
      },
      {
        text: "Identificar si el cliente es una entidad pública.",
        correct: false,
        feedback: "Es una regla de conducta esperada, no una prohibición.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-17",
    prompt: "¿Qué se debe verificar antes de una operación transfronteriza según el módulo?",
    explanation:
      "La norma general indica verificar restricciones, clasificación, destino, usuario final y uso final antes de exportar, importar o transferir tecnología.",
    options: [
      {
        text: "Las restricciones aplicables, la clasificación, el destino, el usuario final y el uso final.",
        correct: true,
        feedback: "Coincide con la norma general del módulo.",
      },
      {
        text: "Solo el país de destino.",
        correct: false,
        feedback: "Es insuficiente; se deben verificar varios elementos.",
      },
      {
        text: "Solo que el cliente acepte el precio.",
        correct: false,
        feedback: "La aceptación del precio no sustituye la verificación de restricciones y controles.",
      },
      {
        text: "Solo la clasificación arancelaria.",
        correct: false,
        feedback: "Es solo uno de varios controles a considerar.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-17",
    prompt:
      "Un comprador solicita enviar el producto a un país distinto del indicado inicialmente y no explica el destino final. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica suspender el envío y solicitar una revisión de cliente, destino, usuario final y autorizaciones.",
    options: [
      {
        text: "Suspender el envío y solicitar una revisión de cliente, destino, usuario final y autorizaciones.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Enviar al nuevo país y documentar después.",
        correct: false,
        feedback: "Debe suspenderse el envío ante la alerta, no enviar y documentar después.",
      },
      {
        text: "Preguntar al comprador y enviarlo si responde.",
        correct: false,
        feedback: "La falta de explicación del destino es una señal de alerta que requiere revisión formal.",
      },
      {
        text: "Cambiar el destino en los documentos sin avisar.",
        correct: false,
        feedback: "Está prohibido modificar clasificación ni documentos para facilitar el envío.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-17",
    prompt: "¿Cuál es una señal de alerta en comercio internacional según el módulo?",
    explanation:
      "Las señales de alerta incluyen que el cliente se niegue a revelar el usuario final.",
    options: [
      {
        text: "Que el cliente se niegue a revelar el usuario final.",
        correct: true,
        feedback: "Está listada como señal de alerta en el módulo.",
      },
      {
        text: "Que la clasificación y documentación estén verificadas.",
        correct: false,
        feedback: "Es un control correcto, no una señal de alerta.",
      },
      {
        text: "Que las partes y destinos estén revisados.",
        correct: false,
        feedback: "Es un control correcto, no una señal de alerta.",
      },
      {
        text: "Que se obtengan licencias y autorizaciones.",
        correct: false,
        feedback: "Es un control correcto, no una señal de alerta.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-18",
    prompt: "¿Qué dice el módulo sobre omitir controles de calidad para cumplir plazos?",
    explanation:
      "La norma general establece que la calidad y seguridad no son negociables y no se deben omitir controles para cumplir plazos.",
    options: [
      {
        text: "La calidad y seguridad no son negociables; no se deben omitir controles para cumplir plazos.",
        correct: true,
        feedback: "Coincide con la norma general del módulo.",
      },
      {
        text: "Se pueden omitir si el plazo es muy urgente.",
        correct: false,
        feedback: "No se deben omitir controles para cumplir plazos.",
      },
      {
        text: "Se pueden omitir si el responsable lo autoriza verbalmente.",
        correct: false,
        feedback: "Una autorización verbal no justifica omitir controles obligatorios.",
      },
      {
        text: "Se pueden omitir si el producto ya pasó pruebas similares.",
        correct: false,
        feedback: "Cada lote requiere completar las pruebas y controles correspondientes.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-18",
    prompt:
      "Un responsable pide aprobar un lote pese a que falta una prueba obligatoria. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica no aprobar el lote, escalar a Calidad y solicitar completar la prueba o una disposición formal autorizada.",
    options: [
      {
        text: "No aprobar el lote; escalar la desviación a Calidad y solicitar completar la prueba o aplicar una disposición formal autorizada.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Aprobar el lote con condición de probarlo después.",
        correct: false,
        feedback: "No se debe aprobar un lote con pruebas pendientes.",
      },
      {
        text: "Aprobarlo si el responsable asume la responsabilidad.",
        correct: false,
        feedback: "La responsabilidad del responsable no justifica omitir la prueba obligatoria.",
      },
      {
        text: "Realizar la prueba por su cuenta sin registrarla.",
        correct: false,
        feedback: "Las pruebas deben registrarse con exactitud y ser trazables.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-18",
    prompt: "¿Qué se debe hacer con productos no conformes según el módulo?",
    explanation:
      "Las conductas esperadas incluyen identificar y segregar productos no conformes.",
    options: [
      {
        text: "Identificarlos y segregarlos.",
        correct: true,
        feedback: "Coincide con las conductas esperadas del módulo.",
      },
      {
        text: "Mezclarlos con productos conformes.",
        correct: false,
        feedback: "Deben segregarse, no mezclarse.",
      },
      {
        text: "Liberarlos con una nota informativa.",
        correct: false,
        feedback: "No se pueden liberar productos no conformes sin disposición autorizada.",
      },
      {
        text: "Desecharlos sin registro.",
        correct: false,
        feedback: "Los registros deben ser íntegros y trazables.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-19",
    prompt: "¿Qué está prohibido respecto a la información material no pública según el módulo?",
    explanation:
      "La sección de información privilegiada prohíbe comprar ni vender valores afectados mientras se posee información material no pública.",
    options: [
      {
        text: "Comprar o vender valores afectados mientras se posee información material no pública.",
        correct: true,
        feedback: "Está expresamente prohibido en la sección de información privilegiada.",
      },
      {
        text: "Compartir la información con cualquiera que lo pregunte.",
        correct: false,
        feedback: "Solo debe compartirse por necesidad profesional y con controles adecuados.",
      },
      {
        text: "Recomendar operar si la información es probable.",
        correct: false,
        feedback: "Está prohibido recomendar operar con base en información no pública.",
      },
      {
        text: "Usar la información para decisiones internas.",
        correct: false,
        feedback: "No debe usarse para obtener ventajas en mercados financieros.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-19",
    prompt:
      "Conoce un contrato significativo aún no anunciado y un familiar pregunta si debería comprar acciones de la compañía. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica no compartir ni insinuar información ni recomendar operar, y consultar a Legal si hay dudas.",
    options: [
      {
        text: "No compartir ni insinuar información ni recomendar operar; seguir las restricciones internas y consultar a Legal si tiene dudas.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "Decirle que compre porque el contrato es positivo.",
        correct: false,
        feedback: "Supondría usar información no pública para recomendar operar.",
      },
      {
        text: "Decirle que no compre sin dar detalles.",
        correct: false,
        feedback: "Tampoco se debe insinuar información; lo correcto es no recomendar operar.",
      },
      {
        text: "Compartir la información confidencial con la familia.",
        correct: false,
        feedback: "Está prohibido compartir información no pública salvo necesidad profesional.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-19",
    prompt: "¿Qué se debe hacer antes de incorporar materiales de terceros según el módulo?",
    explanation:
      "La sección de propiedad intelectual indica comprobar licencias y permisos antes de incorporar materiales de terceros.",
    options: [
      {
        text: "Comprobar licencias y permisos.",
        correct: true,
        feedback: "Coincide con la sección de propiedad intelectual del módulo.",
      },
      {
        text: "Usarlos si no tienen marca de copyright.",
        correct: false,
        feedback: "La falta de marca de copyright no implica que se pueda usar libremente.",
      },
      {
        text: "Copiar código de origen dudoso si es útil.",
        correct: false,
        feedback: "Está prohibido copiar código de origen dudoso.",
      },
      {
        text: "Reutilizar información confidencial de antiguos empleadores.",
        correct: false,
        feedback: "Está prohibido reutilizar información confidencial de antiguos empleadores o clientes.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-20",
    prompt: "¿Qué dice el módulo sobre las credenciales de acceso físico?",
    explanation:
      "La sección de seguridad física indica no prestar credenciales ni permitir accesos por cortesía.",
    options: [
      {
        text: "No prestes credenciales ni permitas accesos por cortesía.",
        correct: true,
        feedback: "Coincide con la sección de seguridad física del módulo.",
      },
      {
        text: "Puede prestar credenciales a un compañero de confianza.",
        correct: false,
        feedback: "Está prohibido prestar credenciales.",
      },
      {
        text: "Los accesos por cortesía están permitidos si son puntuales.",
        correct: false,
        feedback: "Está prohibido permitir accesos por cortesía.",
      },
      {
        text: "Las credenciales solo son necesarias en zonas restringidas.",
        correct: false,
        feedback: "Las credenciales deben protegerse y no prestarse en ningún caso.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-20",
    prompt:
      "Observa que un compañero modifica un registro de inspección y teme que informar afecte a su puesto. ¿Qué debe hacer?",
    explanation:
      "El caso práctico indica conservar solo los datos a los que se tiene acceso legítimo y usar un canal autorizado, y que la organización debe prevenir represalias.",
    options: [
      {
        text: "Conservar únicamente los datos a los que tiene acceso legítimo y utilizar un canal autorizado; la organización debe prevenir represalias.",
        correct: true,
        feedback: "Es la respuesta adecuada del caso práctico del módulo.",
      },
      {
        text: "No informar para proteger su puesto.",
        correct: false,
        feedback: "Debe comunicar por un canal autorizado; la organización debe prevenir represalias.",
      },
      {
        text: "Confrontar directamente al compañero.",
        correct: false,
        feedback: "No se recomienda confrontar; se debe usar un canal autorizado.",
      },
      {
        text: "Modificar el registro para corregirlo usted mismo.",
        correct: false,
        feedback: "No se debe alterar evidencias ni investigar por cuenta propia.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-20",
    prompt: "¿Qué puede incluirse como canal para comunicar inquietudes según el módulo?",
    explanation:
      "El módulo lista los canales posibles y advierte no inventar ni publicar teléfonos, correos o URLs que la organización no haya habilitado.",
    options: [
      {
        text: "El responsable directo, Recursos Humanos, Cumplimiento o asesoría jurídica, auditoría interna o canal ético independiente.",
        correct: true,
        feedback: "Coincide con los canales posibles listados en el módulo.",
      },
      {
        text: "Un teléfono o correo inventado por el empleado.",
        correct: false,
        feedback: "Está prohibido inventar canales que la organización no haya habilitado.",
      },
      {
        text: "Solo redes sociales públicas.",
        correct: false,
        feedback: "No está entre los canales posibles del módulo.",
      },
      {
        text: "Solo el responsable directo sin excepciones.",
        correct: false,
        feedback: "El responsable directo es un canal salvo que esté implicado o no sea seguro; existen otros canales.",
      },
    ],
  },
];