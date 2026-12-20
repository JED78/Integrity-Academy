# ESPECIFICACIÓN PARA OTRA IA — INTEGRITY ACADEMY WEB

**Versión:** 1.0 · **Fecha:** 19-12-2026 · **Estado:** especificación inicial

## 1. Encargo

Actúa como arquitecto/a de software, diseñador/a UX/UI y desarrollador/a full-stack senior. Convierte el proyecto **Integrity Academy** en una aplicación web funcional de formación en ética, integridad y cumplimiento.

No hagas solo una maqueta: implementa navegación, persistencia, autenticación, permisos, gestión de contenido, tests, validaciones y pruebas. Primero inspecciona el repositorio y los archivos existentes. Conserva lo que funcione, no sobrescribas código sin entenderlo y presenta un plan técnico antes de realizar cambios importantes.

Si faltan decisiones esenciales, pregunta al propietario. No inventes empresas cliente, canales de denuncia, teléfonos, direcciones, políticas corporativas, certificaciones ni garantías legales.

## 2. Producto e independencia

**Integrity Academy** es una plataforma independiente. Debe tener marca, logotipo, tipografía, colores e interfaz propios. No debe parecer un producto oficial, filial, asociado, aprobado o patrocinado por GE.

El documento de GE aportado por el propietario solo puede servir como referencia temática general, si el usuario tiene derecho a consultarlo. No copies párrafos, preguntas, imágenes, gráficos, capturas, diseño editorial ni elementos de marca. Redacta contenido, ejemplos, tests y explicaciones originales. No incluyas el PDF de GE en el repositorio, instalador ni distribución.

Incluye una nota como:

> Integrity Academy es una plataforma independiente de formación en ética e integridad. No está afiliada ni respaldada por GE. Sus materiales son educativos y originales, y no sustituyen el asesoramiento jurídico ni las políticas aprobadas por cada organización.

El material es educativo, no asesoramiento jurídico ni una política corporativa ya aprobada. Cada organización debe adaptarlo a su actividad, jurisdicciones, contratos y procedimientos, y revisarlo antes de publicarlo.

## 3. Objetivo funcional

Construir una plataforma con:
- Catálogo y ruta de aprendizaje de 20 módulos.
- Lectura de contenidos Markdown.
- Preguntas tipo test y escenarios prácticos.
- Progreso individual y reanudación del aprendizaje.
- Panel de administración editorial.
- Flujo de revisión, aprobación y publicación.
- Visor de PDF local autorizado por el usuario.
- Diseño responsive y accesible.
- Seguridad, privacidad, auditoría y documentación.

## 4. Roles

Implementa autorización en el servidor; ocultar botones en el frontend no protege una acción.

**Visitante:** presentación y catálogo público si se habilita; sin datos privados.

**Alumno:** acceder a módulos publicados/asignados, leer, responder tests, consultar su propio progreso y resultados, reanudar y gestionar preferencias. No puede ver el progreso de otras personas ni editar contenidos.

**Editor de contenidos:** crear y editar módulos, preguntas y escenarios; guardar borradores y enviar a revisión.

**Revisor/aprobador:** aprobar, rechazar o solicitar cambios; añadir observaciones; dejar identidad, fecha y decisión. Si se exige doble control, un autor no puede aprobar su propio contenido.

**Administrador técnico:** gestionar cuentas, roles y configuración técnica. Acceso mínimo necesario a datos de aprendizaje. Registrar acciones privilegiadas.

## 5. Los 20 módulos iniciales

Conserva estos identificadores estables y permite cambiar títulos desde administración:

| ID | Módulo |
|---|---|
| IA-MOD-01 | Fundamentos de integridad |
| IA-MOD-02 | Toma de decisiones éticas |
| IA-MOD-03 | Conflictos de intereses |
| IA-MOD-04 | Anticorrupción y soborno |
| IA-MOD-05 | Regalos, hospitalidad y cortesías |
| IA-MOD-06 | Información confidencial y protección de datos |
| IA-MOD-07 | Ciberseguridad y uso de tecnología |
| IA-MOD-08 | Competencia justa |
| IA-MOD-09 | Relaciones con terceros |
| IA-MOD-10 | Controles financieros y registros |
| IA-MOD-11 | Fraude y mala conducta |
| IA-MOD-12 | Respeto e igualdad en el trabajo |
| IA-MOD-13 | Seguridad y salud |
| IA-MOD-14 | Medio ambiente y responsabilidad |
| IA-MOD-15 | Derechos humanos |
| IA-MOD-16 | Relaciones con gobiernos y sector público |
| IA-MOD-17 | Comercio internacional y sanciones |
| IA-MOD-18 | Calidad y seguridad de productos |
| IA-MOD-19 | Propiedad intelectual e información privilegiada |
| IA-MOD-20 | Seguridad física y canal de integridad |

Importa los archivos `.md` existentes en el proyecto si están disponibles. No afirmes que se han importado si no los has encontrado. Si faltan, solicita al propietario que los aporte. El material actual es borrador y no debe publicarse automáticamente.

## 6. Estructura obligatoria de cada módulo

Cada módulo debe presentar:
1. Título y descripción.
2. Objetivo de aprendizaje.
3. Norma general.
4. Conductas esperadas.
5. Conductas no permitidas.
6. Señales de alerta.
7. Cómo actuar, paso a paso.
8. Caso práctico original.
9. Preguntas de reflexión.
10. Test de conocimientos.
11. Lista de comprobación.
12. Fuentes, versión y estado editorial.

Admite Markdown de forma segura. Sanitiza HTML y nunca ejecutes scripts embebidos.

Estados editoriales:
- `draft`: borrador no visible al alumno.
- `in_review`: pendiente de revisión.
- `changes_requested`: necesita cambios.
- `approved`: aprobado, aún no necesariamente publicado.
- `published`: visible para alumnos autorizados.
- `archived`: retirado de publicación y conservado según la política documental.

Cada edición de un módulo publicado debe crear una nueva versión. Los intentos de aprendizaje deben conservar la versión exacta que utilizó el alumno. No permitas acceder a borradores mediante URL directa o API.

## 7. Experiencia del alumno

### Dashboard
Mostrar módulos asignados, completados, en curso y pendientes; progreso global; última actividad; botón «Continuar aprendiendo» y avisos. No mostrar rankings públicos por defecto.

### Catálogo
Inspirarse funcionalmente en la lista de módulos de las capturas aportadas, pero con diseño propio. Cada tarjeta muestra identificador/número, título, descripción, estado de aprendizaje y acción para abrir o continuar. El estado editorial interno no debe confundirse con el progreso del alumno. Añadir búsqueda y filtros cuando aporten valor.

### Vista de aprendizaje
Índice de secciones, contenido legible, navegación anterior/siguiente, progreso, guardado automático o explícito y opción para reanudar. Navegación por teclado.

### Tests
Admitir preguntas de opción única o múltiple, explicación después de responder, feedback por opción, aleatorización opcional, umbral de aprobado configurable, número de intentos configurable e historial de intentos. Vincular cada intento a la versión exacta del cuestionario. Todas las preguntas deben ser originales, no copiadas del PDF.

### Escenarios
Usar situaciones ficticias y realistas. No pedir al alumno que revele experiencias sensibles, nombres reales o datos de compañeros. Un escenario educativo no es una denuncia real. En situaciones complejas, explicar cuándo hay que consultar a especialistas.

### Finalización
Mostrar resultado, objetivos completados, puntos que repasar y fecha. No afirmar acreditación externa. Si se crea un certificado, denominarlo constancia interna e identificar emisor y criterios reales.

## 8. Panel de administración

Crear una zona protegida para:
- Listar, crear, editar, duplicar y archivar módulos.
- Editar título, resumen, orden, idioma, contenido y duración estimada.
- Crear y editar preguntas, opciones, respuestas correctas y explicaciones.
- Crear escenarios y listas de comprobación.
- Guardar borradores y enviar a revisión.
- Aprobar, rechazar, solicitar cambios, publicar y retirar.
- Consultar versiones e historial de cambios.
- Gestionar usuarios, roles y asignaciones si se habilitan.
- Exportar informes agregados con permisos.

Cada contenido debe guardar identificador, versión, idioma, autor, responsable, fechas de creación y modificación, estado, revisor, aprobador, fecha de aprobación, fuentes y notas de cambios. No publicar si faltan los campos de revisión obligatorios.

### Flujo editorial
1. Autor crea o modifica el contenido.
2. Guarda borrador.
3. Envía a revisión.
4. Revisor aprueba, rechaza o solicita cambios.
5. Si hay cambios, vuelve al autor.
6. Tras aprobación, usuario autorizado publica.
7. Se guarda versión, actor y fecha.
8. Cualquier modificación posterior crea nueva versión y vuelve a revisión.

## 9. Visor de PDF local

El usuario puede seleccionar un PDF local que esté autorizado a utilizar.

Requisitos:
- Mostrar confirmación: «Confirmo que tengo derecho o autorización para utilizar este documento».
- No incluir PDFs de terceros en la distribución.
- No subir el PDF a servidor por defecto ni transmitirlo a servicios externos.
- No extraer, indexar, resumir o reutilizar automáticamente su contenido sin autorización explícita, función definida y revisión legal.
- No eludir DRM, contraseñas ni controles técnicos.
- Validar el tipo real del archivo, no solo su extensión; limitar tamaño y usar visor seguro.
- Evitar que contenido activo del PDF acceda a recursos locales.
- Permitir cerrar y eliminar documento y metadatos.
- Metadatos opcionales: nombre, tamaño, fecha y hash SHA-256.
- No almacenar el PDF si no es necesario.

El visor es una función documental separada de los módulos originales de Integrity Academy.

## 10. Privacidad

Diseña con privacidad desde el inicio y somete el tratamiento a revisión RGPD y normativa española/europea aplicable.

- Recoger solo datos necesarios.
- Informar de finalidad, base jurídica, conservación y derechos.
- No pedir datos sensibles para completar cursos.
- No almacenar denuncias reales dentro del sistema educativo.
- Separar datos de formación de cualquier futuro canal de denuncias.
- Limitar acceso por rol y necesidad.
- Definir conservación y borrado.
- No mostrar progreso individual a otros alumnos.
- No usar resultados para decisiones laborales automatizadas.
- Evitar analítica invasiva y cookies no necesarias.

Un canal ético real debe ser un proyecto separado, con revisión legal, privacidad, seguridad, independencia, procedimiento de investigación y garantías aplicables. No simules que existe un canal. No publiques teléfono, correo o URL ficticios.

## 11. Seguridad técnica

Como mínimo:
- Autenticación segura y contraseñas con hash moderno; nunca texto plano.
- Recuperación de cuenta segura.
- Protección contra fuerza bruta.
- Sesiones seguras y expiración.
- Cookies `HttpOnly`, `Secure`, `SameSite` cuando proceda.
- Protección CSRF cuando aplique.
- Prevención XSS con escape y sanitización.
- ORM/consultas parametrizadas contra SQL injection.
- Validación en servidor.
- Autorización en cada endpoint.
- Rate limiting en rutas sensibles.
- Secretos mediante variables de entorno o gestor de secretos.
- HTTPS en producción.
- Cabeceras de seguridad y CSP.
- Logs sin contraseñas, tokens ni datos innecesarios.
- Copias de seguridad y pruebas de restauración.
- Dependencias mantenidas y análisis de vulnerabilidades.
- Separación de entornos desarrollo, test y producción.

Nunca incluyas claves API, contraseñas ni secretos en el repositorio.

## 12. UX/UI y accesibilidad

Diseña una identidad visual propia, profesional y sobria; no imites GE. Dirección visual orientativa: fondo claro, azul oscuro propio, color secundario discreto, tipografía legible, tarjetas con jerarquía clara, iconos con licencia compatible, buen contraste y estados comprensibles.

Páginas mínimas:
1. Login/registro si se usan cuentas.
2. Inicio del alumno.
3. Ruta de aprendizaje.
4. Detalle del módulo.
5. Test y escenarios.
6. Resultados y progreso.
7. Perfil y preferencias.
8. Panel de administración.
9. Editor de módulos.
10. Revisión y publicación.
11. Gestión de usuarios y roles.
12. Acerca de, aviso legal y privacidad.

Responsive para móvil, tablet y escritorio. Como objetivo de accesibilidad, usar WCAG 2.2 AA como referencia: teclado, foco visible, etiquetas, contraste, encabezados semánticos, errores comprensibles, compatibilidad con lectores de pantalla y no depender solo del color.

## 13. Arquitectura sugerida

Primero inspecciona el repositorio y conserva el stack existente si es adecuado. Si no existe proyecto, propone una arquitectura mantenible. Opción inicial posible:
- Frontend: Next.js + TypeScript.
- UI: React y componentes accesibles.
- Backend: API integrada o backend separado.
- Base de datos: PostgreSQL.
- ORM: Prisma u opción equivalente.
- Autenticación mantenida con roles.
- Contenido Markdown validado y versionado.
- En primera versión, PDFs solo locales.
- Pruebas unitarias, integración y end-to-end.

No adoptes esta pila automáticamente si el proyecto ya utiliza otra tecnología válida. Explica las decisiones y sus costes.

### Modelo de datos orientativo
- `User`: id, email, display_name, password_hash/proveedor, status, timestamps.
- `Role` y `UserRole`: roles y asignaciones.
- `Module`: id, slug, title, summary, order, status, current_published_version_id.
- `ModuleVersion`: id, module_id, version, language, content_markdown, author_id, reviewer_id, approver_id, status, dates, change_notes, source_references.
- `Question`: id, module_version_id, type, prompt, explanation, order.
- `AnswerOption`: id, question_id, text, is_correct, feedback.
- `Scenario`: id, module_version_id, title, situation, choices, explanation, order.
- `Assignment`: user_id/group_id, module_id, assigned_at, status.
- `LearningProgress`: user_id, module_version_id, last_section, completion_percentage, status, started_at, completed_at.
- `QuizAttempt`: id, user_id, module_version_id, score, passed, started_at, submitted_at.
- `AuditEvent`: id, actor_id, action, resource_type, resource_id, timestamp, metadata mínima.

Define claves foráneas, índices, restricciones, política de borrado y aislamiento de datos.

## 14. Idiomas e informes

Idioma inicial propuesto: español (`es`), con modelo preparado para otros idiomas. Cada traducción de contenido legal requiere revisión; no traduzcas automáticamente y publiques.

Primera versión de informes:
- Progreso propio del alumno.
- Informes administrativos agregados por módulo o grupo, con permisos.
- CSV opcional.
- Sin rankings públicos.
- Registrar exportaciones administrativas.

## 15. Pruebas y aceptación

La aplicación no se considera terminada hasta verificar:

**Permisos**
- Alumno no accede a administración.
- Alumno no consulta progreso ajeno.
- Borradores no son accesibles por URL ni API.
- Se respeta la doble revisión si está configurada.

**Aprendizaje**
- Solo aparecen módulos publicados y asignados.
- Se puede abrir, leer y reanudar.
- El progreso persiste.
- Tests calculan correctamente.
- Intentos quedan vinculados a su versión.

**Administración**
- Crear/editar módulo.
- Guardar borrador y enviar a revisión.
- Solicitar cambios, aprobar y publicar.
- Crear nueva versión conservando historial.
- Archivar módulo.

**PDF**
- Selección local y confirmación de autorización.
- Rechazo de PDF inválido o demasiado grande.
- No se envía al servidor en la primera versión.
- Cierre y eliminación del documento.

**Calidad**
- Validación cliente y servidor.
- Pruebas de seguridad según arquitectura.
- Navegación por teclado y contraste.
- Diseño responsive y pruebas en navegadores modernos.

## 16. Fases de desarrollo

**Fase 0 — Inspección:** repositorio, archivos Markdown, stack, riesgos, arquitectura y plan.

**Fase 1 — Base:** estructura, navegación, diseño, base de datos, autenticación, roles y páginas.

**Fase 2 — Módulos:** importar los 20 Markdown disponibles, catálogo, vista de módulo, estados editoriales, versiones y progreso.

**Fase 3 — Evaluación:** motor de preguntas, escenarios, intentos, puntuaciones y feedback.

**Fase 4 — Administración:** editor, flujo de revisión, publicación, versiones y auditoría.

**Fase 5 — PDF:** visor local seguro, confirmación de derechos y procesamiento local.

**Fase 6 — Calidad y despliegue:** pruebas, seguridad, accesibilidad, rendimiento, documentación, copias de seguridad y restauración.

Entrega una versión funcional al final de cada fase. Prioriza una primera versión segura y utilizable frente a muchas pantallas incompletas.

## 17. Decisiones pendientes: no inventar

Pregunta o deja valores provisionales identificados:
- Marca e identidad visual definitiva.
- Plataforma pública, privada o para una organización.
- Registro abierto o acceso por invitación.
- Quién puede editar, revisar y aprobar.
- Idiomas.
- Asignación por grupos.
- Umbral de aprobado y número de intentos.
- Certificado interno o ausencia de certificado.
- Exportaciones.
- Conservación del progreso.
- Hosting y ubicación de datos.
- Aviso legal, privacidad y términos.
- Canales internos reales de consulta.

## 18. Entregables de la IA desarrolladora

Al final de cada fase informa de:
1. Qué se implementó.
2. Archivos creados/modificados.
3. Cómo ejecutar localmente.
4. Variables necesarias y `.env.example` sin secretos.
5. Migraciones y cómo ejecutarlas.
6. Pruebas realizadas y resultados.
7. Problemas conocidos.
8. Decisiones que requieren aprobación.

Entregables finales: aplicación funcional, código fuente, migraciones, contenido inicial si los archivos están disponibles, panel administrativo, pruebas, README, guía de despliegue, `.env.example`, arquitectura y lista de comprobación de seguridad/accesibilidad.

## 19. Orden inmediata de trabajo

Empieza inspeccionando el proyecto actual. Devuelve primero:
- resumen de lo que ya existe;
- stack detectado;
- archivos de contenido encontrados;
- arquitectura recomendada;
- fases y tareas;
- dudas imprescindibles.

Después implementa paso a paso. No publiques módulos como aprobados por defecto. No simules funciones que no estén conectadas a persistencia o backend. Si algo no puede hacerse de forma segura, explica el límite y documenta lo pendiente.

**Resultado esperado:** una aplicación web independiente llamada Integrity Academy, con 20 módulos de ética y cumplimiento, tests, escenarios prácticos, seguimiento del alumno y administración editorial con revisión y aprobación.
