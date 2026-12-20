export type SimulatorOption = {
  id: string;
  text: string;
  nextNodeId: string | null;
  feedback: string;
  scoreImpact: number;
};

export type SimulatorNode = {
  id: string;
  title: string;
  description: string;
  options: SimulatorOption[];
  isEnding: boolean;
};

export type SimulatorScenario = {
  id: string;
  title: string;
  description: string;
  moduleId: string;
  moduleTitle: string;
  startNodeId: string;
  nodes: SimulatorNode[];
};

export const SIMULATOR_SCENARIOS: SimulatorScenario[] = [
  {
    id: "sim-01",
    title: "El regalo del proveedor",
    description: "Un proveedor importante te ofrece un reloj de valor elevado como \"agradecimiento\" por la relación comercial. Debes decidir qué hacer.",
    moduleId: "IA-MOD-05",
    moduleTitle: "Regalos, hospitalidad y cortesías",
    startNodeId: "sim-01-a",
    nodes: [
      {
        id: "sim-01-a",
        title: "La oferta",
        description: "Durante una reunión con el proveedor, te entrega un reloj de marca con un valor aproximado de 500 euros, diciendo que es un gesto de agradecimiento por continuar trabajando juntos.",
        options: [
          {
            id: "sim-01-a-1",
            text: "Aceptar el reloj y agradecer al proveedor",
            nextNodeId: "sim-01-b",
            feedback: "Incorrecto. Aceptar regalos de valor elevado puede considerarse un intento de influencia y viola la política de regalos.",
            scoreImpact: -10,
          },
          {
            id: "sim-01-a-2",
            text: "Declinar amablemente y explicar la política",
            nextNodeId: "sim-01-c",
            feedback: "Correcto. Declinar regalos que exceden el umbral permitido es la acción adecuada según la política de regalos y hospitalidad.",
            scoreImpact: 10,
          },
          {
            id: "sim-01-a-3",
            text: "Aceptarlo pero declararlo al departamento de ética",
            nextNodeId: "sim-01-d",
            feedback: "Parcialmente correcto. Aunque declararlo es mejor que ocultarlo, la política establece que no se deben aceptar regalos de valor elevado.",
            scoreImpact: 0,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-01-b",
        title: "Consecuencias",
        description: "Has aceptado el reloj. Algunas semanas después, el proveedor solicita un trato preferente en una licitación, implicando que le debes un favor por el regalo.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-01-c",
        title: "Respuesta del proveedor",
        description: "Has declinado el regalo explicando la política. El proveedor entiende la posición y la relación comercial continúa de forma profesional y transparente.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-01-d",
        title: "Declaración",
        description: "Has aceptado el reloj pero lo has declarado. El departamento de ética te indica que debes devolverlo y que en el futuro no debes aceptar regalos de este valor.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-02",
    title: "El informe con datos faltantes",
    description: "Tu supervisor te pide firmar un informe financiero que falta una comprobación obligatoria, argumentando que hay un plazo ajustado.",
    moduleId: "IA-MOD-10",
    moduleTitle: "Controles financieros y registros",
    startNodeId: "sim-02-a",
    nodes: [
      {
        id: "sim-02-a",
        title: "La presión del supervisor",
        description: "Tu supervisor te entrega un informe para que lo firmes hoy mismo, pero notas que falta una comprobación obligatoria. Te dice que \"el plazo es lo que importa\".",
        options: [
          {
            id: "sim-02-a-1",
            text: "Firmar el informe para cumplir el plazo",
            nextNodeId: "sim-02-b",
            feedback: "Incorrecto. Firmar un informe con datos incompletos o falseados constituye una falta grave y puede tener consecuencias legales.",
            scoreImpact: -15,
          },
          {
            id: "sim-02-a-2",
            text: "Negarse a firmar y explicar qué falta",
            nextNodeId: "sim-02-c",
            feedback: "Correcto. No se debe firmar documentación incompleta. Debes explicar qué control falta y solicitar una fecha realista.",
            scoreImpact: 10,
          },
          {
            id: "sim-02-a-3",
            text: "Firmar con una nota al pie diciendo que falta la comprobación",
            nextNodeId: "sim-02-d",
            feedback: "Parcialmente correcto. Aunque identificas el problema, firmar un informe incompleto sigue siendo una irregularidad.",
            scoreImpact: -5,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-02-b",
        title: "Auditoría",
        description: "Durante una auditoría interna se descubre que el informe carecía de la comprobación obligatoria. Tu firma aparece como responsable del documento.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-02-c",
        title: "Resolución",
        description: "Has explicado al supervisor qué control falta. Se acuerda una nueva fecha de entrega y el informe se completa correctamente antes de firmarlo.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-02-d",
        title: "Advertencia",
        description: "El informe se procesa con tu nota, pero el equipo de finanzas lo rechaza por no cumplir con los controles obligatorios. Se te solicita repetir el proceso correctamente.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-03",
    title: "El acceso no autorizado",
    description: "Un compañero de otro departamento te pide sus credenciales de acceso al sistema de clientes porque \"olvidó las suyas\" y necesita terminar una tarea urgente.",
    moduleId: "IA-MOD-06",
    moduleTitle: "Información confidencial y datos",
    startNodeId: "sim-03-a",
    nodes: [
      {
        id: "sim-03-a",
        title: "La solicitud del compañero",
        description: "Un compañero de otro departamento te pide por mensaje que le prestes tus credenciales de acceso al sistema de clientes, argumentando urgencia.",
        options: [
          {
            id: "sim-03-a-1",
            text: "Compartir las credenciales por la urgencia",
            nextNodeId: "sim-03-b",
            feedback: "Incorrecto. Compartir credenciales viola la política de seguridad y permite accesos no autorizados a datos confidenciales.",
            scoreImpact: -15,
          },
          {
            id: "sim-03-a-2",
            text: "Negarse y ofrecer ayuda alternativa",
            nextNodeId: "sim-03-c",
            feedback: "Correcto. Las credenciales son personales e intransferibles. Debes negarte y ofrecer alternativas, como contactar al soporte de TI.",
            scoreImpact: 10,
          },
          {
            id: "sim-03-a-3",
            text: "Escribir las credenciales en un papel y dejarlas en su escritorio",
            nextNodeId: "sim-03-d",
            feedback: "Incorrecto. Dejar credenciales escritas es igual de inseguro que compartirlas directamente.",
            scoreImpact: -10,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-03-b",
        title: "Brecha de datos",
        description: "Al acceder con tus credenciales, el compañero consulta información de clientes que no le corresponde. Se detecta un acceso indebido en los registros del sistema.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-03-c",
        title: "Solución adecuada",
        description: "Has negado el acceso y sugerido que contacte al soporte de TI para restablecer sus credenciales. El problema se resuelve de forma segura.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-03-d",
        title: "Credenciales expuestas",
        description: "El papel con las credenciales es encontrado por otra persona, que accede al sistema antes de que se puedan cambiar las contraseñas.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-04",
    title: "El soborno para acelerar un trámite",
    description: "Un funcionario público sugiere que un \"pequeño pago extra\" aceleraría la aprobación de una licencia que tu empresa necesita con urgencia.",
    moduleId: "IA-MOD-16",
    moduleTitle: "Relaciones con gobiernos y sector público",
    startNodeId: "sim-04-a",
    nodes: [
      {
        id: "sim-04-a",
        title: "La solicitud del funcionario",
        description: "Durante una reunión para gestionar una licencia, el funcionario menciona de forma informal que un pago adicional podría \"desbloquear\" el proceso más rápido.",
        options: [
          {
            id: "sim-04-a-1",
            text: "Aceptar y hacer el pago para no perder tiempo",
            nextNodeId: "sim-04-b",
            feedback: "Incorrecto. Los pagos de facilitación son sobornos y están prohibidos por la política anticorrupción y la ley.",
            scoreImpact: -15,
          },
          {
            id: "sim-04-a-2",
            text: "Negarse y explicar que la empresa no realiza pagos indebidos",
            nextNodeId: "sim-04-c",
            feedback: "Correcto. No se debe realizar ningún pago indebido. Se debe informar al responsable de compliance y documentar el incidente.",
            scoreImpact: 10,
          },
          {
            id: "sim-04-a-3",
            text: "Consultar con el departamento legal antes de decidir",
            nextNodeId: "sim-04-d",
            feedback: "Parcialmente correcto. Consultar es positivo, pero la respuesta inmediata debe ser una negativa clara a cualquier pago indebido.",
            scoreImpact: 0,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-04-b",
        title: "Consecuencias",
        description: "El pago se realizó, pero el trámite no se aceleró. Posteriormente, una auditoría interna descubre el pago no registrado y se abre un proceso disciplinario y legal.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-04-c",
        title: "Resolución",
        description: "Has rechazado el pago y reportado el incidente. El proceso de licencia continúa por los canales oficiales y la empresa mantiene su integridad.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-04-d",
        title: "Respuesta legal",
        description: "El departamento legal confirma que no se puede realizar ningún pago. Se comunica al funcionario que la empresa cumple con todas las leyes anticorrupción.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-05",
    title: "El conflicto de intereses en la contratación",
    description: "Estás formando parte del comité que evalúa proveedores para un proyecto. Uno de los candidatos es propiedad de un familiar cercano.",
    moduleId: "IA-MOD-03",
    moduleTitle: "Conflictos de intereses",
    startNodeId: "sim-05-a",
    nodes: [
      {
        id: "sim-05-a",
        title: "El familiar aparece",
        description: "Al revisar las propuestas, reconoces que una de las empresas candidatas pertenece a un familiar tuyo. No lo has declarado aún.",
        options: [
          {
            id: "sim-05-a-1",
            text: "No decir nada y participar en la evaluación normalmente",
            nextNodeId: "sim-05-b",
            feedback: "Incorrecto. Debes declarar el conflicto y apartarte del proceso para garantizar la imparcialidad.",
            scoreImpact: -15,
          },
          {
            id: "sim-05-a-2",
            text: "Declarar el conflicto y apartarte de la evaluación",
            nextNodeId: "sim-05-c",
            feedback: "Correcto. Declarar el conflicto de intereses y abstenerse es la acción ética y requerida por la política.",
            scoreImpact: 10,
          },
          {
            id: "sim-05-a-3",
            text: "Informar solo verbalmente al comité pero seguir participando",
            nextNodeId: "sim-05-d",
            feedback: "Parcialmente correcto. Informar verbalmente no es suficiente; debes apartarte formalmente del proceso de decisión.",
            scoreImpact: -5,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-05-b",
        title: "Auditoría interna",
        description: "Se descubre que participaste en la evaluación de un proveedor vinculado a un familiar sin declararlo. Se abre una investigación por conflicto de intereses no reportado.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-05-c",
        title: "Procedimiento correcto",
        description: "Has declarado el conflicto y te has apartado. Otro miembro del comité evalúa la propuesta de tu familiar de forma imparcial.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-05-d",
        title: "Observación",
        description: "Has mencionado el conflicto verbalmente pero sigues votando. El comité cuestiona tu imparcialidad y se solicita que te retires del proceso.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-06",
    title: "El phishing dirigido",
    description: "Recibes un correo que parece venir del departamento de IT pidiéndote que verifiques tu contraseña debido a un \"intento de acceso sospechoso\".",
    moduleId: "IA-MOD-07",
    moduleTitle: "Ciberseguridad y uso de tecnología",
    startNodeId: "sim-06-a",
    nodes: [
      {
        id: "sim-06-a",
        title: "El correo sospechoso",
        description: "El mensaje tiene urgencia, errores ortográficos leves y un enlace para restablecer credenciales. El remitente dice ser de soporte técnico.",
        options: [
          {
            id: "sim-06-a-1",
            text: "Hacer clic en el enlace e ingresar las credenciales",
            nextNodeId: "sim-06-b",
            feedback: "Incorrecto. Nunca hagas clic en enlaces de verificación no solicitados ni entregues tu contraseña por correo.",
            scoreImpact: -15,
          },
          {
            id: "sim-06-a-2",
            text: "No hacer clic y reportar el correo al equipo de seguridad",
            nextNodeId: "sim-06-c",
            feedback: "Correcto. Reportar el intento de phishing permite al equipo de seguridad bloquear la amenaza y proteger a todos.",
            scoreImpact: 10,
          },
          {
            id: "sim-06-a-3",
            text: "Responder al correo preguntando si es legítimo",
            nextNodeId: "sim-06-d",
            feedback: "Parcialmente correcto. Responder puede confirmar que tu correo está activo y atraer más ataques. Lo mejor es no responder y reportar directamente.",
            scoreImpact: -5,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-06-b",
        title: "Cuenta comprometida",
        description: "Ingresaste tus credenciales en un sitio falso. Un atacante accede a tu correo y a los datos de clientes que gestionas.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-06-c",
        title: "Ataque bloqueado",
        description: "Has reportado el correo. El equipo de seguridad bloquea el dominio y alerta a toda la empresa sobre el intento de phishing.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-06-d",
        title: "Respuesta al atacante",
        description: "Al responder, confirmas que tu correo es activo. Recibes más mensajes de phishing dirigidos específicamente a ti.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-07",
    title: "El proveedor sin debida diligencia",
    description: "Necesitas contratar con urgencia a un proveedor para un servicio crítico. Un conocido te recomienda una empresa que no ha pasado por el proceso de evaluación de terceros.",
    moduleId: "IA-MOD-09",
    moduleTitle: "Relaciones con terceros",
    startNodeId: "sim-07-a",
    nodes: [
      {
        id: "sim-07-a",
        title: "La recomendación",
        description: "El proveedor promete entregar rápido y a buen precio, pero no hay información sobre sus antecedentes, reputación ni cumplimiento normativo.",
        options: [
          {
            id: "sim-07-a-1",
            text: "Contratar inmediatamente por la urgencia",
            nextNodeId: "sim-07-b",
            feedback: "Incorrecto. No se debe contratar a un tercero sin realizar la debida diligencia correspondiente.",
            scoreImpact: -15,
          },
          {
            id: "sim-07-a-2",
            text: "Exigir la debida diligencia antes de contratar",
            nextNodeId: "sim-07-c",
            feedback: "Correcto. La evaluación de terceros es obligatoria antes de cualquier relación comercial, incluso con urgencia.",
            scoreImpact: 10,
          },
          {
            id: "sim-07-a-3",
            text: "Contratar por un periodo breve mientras se hace la diligencia",
            nextNodeId: "sim-07-d",
            feedback: "Parcialmente correcto. Aún sin diligencia completa no se debe iniciar ninguna relación comercial formal.",
            scoreImpact: -5,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-07-b",
        title: "Incumplimiento del proveedor",
        description: "El proveedor no cumple con las normativas laborales ni de seguridad. La empresa enfrenta multas y daño reputacional por no haber verificado sus antecedentes.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-07-c",
        title: "Evaluación completada",
        description: "Has realizado la debida diligencia. El proveedor cumple con los requisitos y la relación comercial comienza con todas las garantías.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-07-d",
        title: "Riesgo asumido",
        description: "Iniciaste la relación sin diligencia completa. El proveedor incumple plazos y no hay contrato claro que proteja a la empresa.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-08",
    title: "El derrame de residuos",
    description: "Durante una operación rutinaria, notas que un operario está vertiendo residuos químicos en el drenaje pluvial en lugar del contenedor de residuos peligrosos.",
    moduleId: "IA-MOD-14",
    moduleTitle: "Medio ambiente y responsabilidad",
    startNodeId: "sim-08-a",
    nodes: [
      {
        id: "sim-08-a",
        title: "El vertido indebido",
        description: "El operario dice que \"siempre se ha hecho así\" y que no hay tiempo para llevar los residuos al punto adecuado.",
        options: [
          {
            id: "sim-08-a-1",
            text: "Mirar hacia otro lado para no tener problemas",
            nextNodeId: "sim-08-b",
            feedback: "Incorrecto. Ignorar una violación ambiental te hace cómplice y expone a la empresa a sanciones graves.",
            scoreImpact: -15,
          },
          {
            id: "sim-08-a-2",
            text: "Detener el vertido y reportar al responsable ambiental",
            nextNodeId: "sim-08-c",
            feedback: "Correcto. Debes detener la actividad insegura y reportarla inmediatamente para contener el impacto y corregir el procedimiento.",
            scoreImpact: 10,
          },
          {
            id: "sim-08-a-3",
            text: "Decirle al operario que tenga más cuidado la próxima vez",
            nextNodeId: "sim-08-d",
            feedback: "Parcialmente correcto. Una advertencia verbal no es suficiente; se debe reportar y documentar el incidente.",
            scoreImpact: -5,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-08-b",
        title: "Contaminación",
        description: "Los residuos llegan al sistema de drenaje y afectan el ecosistema local. La empresa recibe una multa ambiental y daño reputacional.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-08-c",
        title: "Corrección",
        description: "Has detenido el vertido y reportado el incidente. El equipo ambiental contiene el derrame y capacita al operario en el procedimiento correcto.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-08-d",
        title: "Repetición",
        description: "El operario vuelve a verter residuos incorrectamente al día siguiente porque no hubo una consecuencia formal ni reporte.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-09",
    title: "El acoso en el lugar de trabajo",
    description: "Un compañero hace repetidamente comentarios inapropiados sobre la apariencia de otra persona en el equipo, creando un ambiente incómodo.",
    moduleId: "IA-MOD-12",
    moduleTitle: "Respeto y lugar de trabajo",
    startNodeId: "sim-09-a",
    nodes: [
      {
        id: "sim-09-a",
        title: "Los comentarios",
        description: "Has sido testigo de varios comentarios y chistes que hacen sentir incómoda a una compañera de trabajo. Ella no ha dicho nada públicamente.",
        options: [
          {
            id: "sim-09-a-1",
            text: "No intervenir para no meterte en problemas",
            nextNodeId: "sim-09-b",
            feedback: "Incorrecto. El silencio permite que el acoso continúe. Debes reportarlo o apoyar a la persona afectada.",
            scoreImpact: -15,
          },
          {
            id: "sim-09-a-2",
            text: "Reportar al departamento de recursos humanos o canal de ética",
            nextNodeId: "sim-09-c",
            feedback: "Correcto. Reportar el comportamiento permite que la empresa investigue y proteja a la persona afectada.",
            scoreImpact: 10,
          },
          {
            id: "sim-09-a-3",
            text: "Decirle al compañero en privado que pare",
            nextNodeId: "sim-09-d",
            feedback: "Parcialmente correcto. Hablar en privado puede ayudar, pero si el comportamiento continua debe reportarse formalmente.",
            scoreImpact: 0,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-09-b",
        title: "Escalada",
        description: "El comportamiento continúa y la persona afectada termina renunciando por el ambiente hostil. La empresa pierde talento y enfrenta una reclamación.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-09-c",
        title: "Intervención",
        description: "Has reportado el incidente. Recursos humanos investiga y toma medidas correctivas, restaurando un ambiente de trabajo respetuoso.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-09-d",
        title: "Sin cambio",
        description: "Le pediste al compañero que parara, pero los comentarios continúan. Sin un reporte formal, no hay registro ni consecuencia.",
        options: [],
        isEnding: true,
      },
    ],
  },
];

