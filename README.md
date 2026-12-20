# Integrity Academy

Plataforma independiente de formación en ética, integridad y cumplimiento. Material educativo original,
sin afiliación, aprobación o patrocinio de GE. No constituye asesoramiento jurídico ni una política
corporativa ya aprobada.

> Integrity Academy es una plataforma independiente de formación en ética e integridad. No está
> afiliada ni respaldada por GE. Sus materiales son educativos y originales, y no sustituyen el
> asesoramiento jurídico ni las políticas aprobadas por cada organización.

## Estado actual

Esta entrega implementa la Fase 0 (inspección) y la Fase 1 (base), la importación de los 20
módulos Markdown, el flujo editorial y una sección de Test y práctica sobre los 20 módulos. Incluye
autenticación, roles, panel administrativo, catálogo,
vista de módulo, progreso básico, 60 preguntas de práctica (3 por módulo) y un test de 20 preguntas (una por módulo) con umbral de aprobación del
70%. Incluye además un editor básico de preguntas para la versión actual en borrador.

Aún no están implementadas, por diseño y para fases posteriores:

- editor básico de preguntas para borradores; escenarios y evaluaciones por módulo (Fase 3/4);
- visor de PDF local con confirmación de derechas y procesamiento local (Fase 5);
- exportaciones, recuperación de cuenta por correo y 2FA;
- despliegue y copias de seguridad en producción.

No se publica ningún contenido por defecto al ejecutar `npm run db:seed`: los 20 módulos se importan
como `draft` y la publicación se resetea. En este entorno local los 20 módulos están publicados para
probar el catálogo y el Test; el seed vuelve a dejarlos en borrador.

## Requisitos

- Node.js 20+ (probado con Node 24).
- npm 11+.
- Para desarrollo: SQLite (incluido). Para producción, PostgreSQL y un proveedor de correo
  si se añade recuperación de cuenta.

## Ejecución local

```bash
npm install
# Crea o ajusta .env con DATABASE_URL, SESSION_SECRET y SEED_PASSWORD (>=12 caracteres).
# .env.example contiene las claves; no incluyas secretos reales en el repositorio.
npx prisma migrate deploy
npm run db:seed
npm run dev
```

Abre `http://localhost:3000` e inicia sesión con una cuenta de demostración.

Cuentas de demostración (misma contraseña definida en `SEED_PASSWORD`):

- `admin@integrity.local` — ADMIN
- `editor@integrity.local` — EDITOR
- `reviewer@integrity.local` — REVIEWER
- `student@integrity.local` — STUDENT

El seed **reemplaza** las contraseñas de estas cuentas y reinstraña los módulos `IA-MOD-*`
como borradores. Úsalo solo en desarrollo. Cambia las contraseñas y elimina las cuentas de
demostración antes de cualquier despliegue real.

### Acceso rápido de desarrollo

Con `ALLOW_DEV_ADMIN_LOGIN=true` (solo en `.env.local`, nunca en producción) `/login` muestra un
botón que crea o reutiliza `admin@hotmail.com` con la contraseña de prueba `1234` y entra como
ADMIN. Es una cuenta de prueba: elimínala o desactiva la bandera antes de desplegar.

## Scripts

```bash
npm run dev          # servidor de desarrollo
npm run build        # generate Prisma + build de producción
npm run start        # servidor de producción (después de build)
npm run typecheck    # TypeScript sin emitir
npm test             # pruebas de Vitest
npm run db:migrate   # crear/apply migración en desarrollo
npm run db:deploy    # aplicar migraciones en producción
npm run db:seed      # importar módulos y cuentas de demostración
```

## Arquitectura

- **Frontend/backend**: Next.js 15 (App Router) con TypeScript. Server Components para
  lectura y Server Actions para mutaciones. Sin framework de UI ni dependencias externas
  de estilos.
- **Base de datos**: Prisma sobre SQLite en local. El modelo está definido para migrar a
  PostgreSQL cambiando el provider y la URL; no se despliega con SQLite en producción.
- **Autenticación**: correo/contraseña con hash scrypt (node:crypto), sesiones aleatorias
  almacenadas como hash SHA-256 en base de datos y cookie `HttpOnly`, `SameSite=Lax`,
  `Secure` en producción. Sin JWT en cliente.
- **Autorización**: comprobación por servidor en cada Server Action y página. Roles
  ADMIN, EDITOR, REVIEWER y STUDENT. Middleware solo como primera puerta de UX; no sustituye
  las comprobaciones reales.
- **Contenido**: Markdown renderizado en servidor con `markdown-it` y saneado con
  `sanitize-html`; se desactiva HTML y se restringen esquemas/etiquetas. Los encabezados
  obtienen IDs estáticos para el índice.
- **Editorial**: versiones inmutables por contenido, estados editoriales, autor/revisor/
  aprobador, notas y auditoría. Editar una versión publicada crea una nueva versión; la
  publicada sigue disponible hasta que la nueva se publique.
- **Progreso**: por usuario y módulo, con porcentaje/estado y versión asociada. El botón
  «Marcar como completado» es una acción explícita del alumno; no hay telemetría invasiva.
- **Asignaciones**: un ADMIN puede asignar o quitar módulos por usuario desde el editor del módulo.
  Cuando existe al menos una asignación para un usuario, este ve solo los módulos asignados; si no
  tiene ninguna, ve el catálogo completo.
- **Test y práctica**: 60 preguntas de práctica (3 por módulo) con retroalimentación inmediata y
  20 preguntas de test (una por módulo). El servidor recalcula el resultado, aplica el umbral del
  70% y persiste cada intento en `TestAttempt`; la práctica no se registra. Las opciones del test
  no exponen la respuesta correcta en el cliente; las de la práctica sí.
- **Preguntas administrativas**: ADMIN/EDITOR pueden editar o crear preguntas solo en la versión
  actual en borrador desde `/admin/questions`. No se modifican versiones publicadas; la validación
  exige 2–6 opciones y exactamente una respuesta correcta.
- **PDF**: la especificación exige visor local, confirmación de derechos, validación real
  de tipo/tamaño, hash SHA-256 y ausencia de subida por defecto. No se implementa en esta
  fase para no simular una función de seguridad.

### Modelo de datos (resumen)

- `User`, `Role`, `UserRole`, `Session`.
- `Module` (ID estable `IA-MOD-xx`, orden, versión actual y publicada, archivo).
- `ModuleVersion` (contenido Markdown, estado, autor/revisor/aprobador, fechas, notas,
  referencias).
- `Question` y `AnswerOption`: 3 preguntas por versión publicada (60 en total), con opciones y
  una respuesta correcta.
- `Scenario`: tabla preparada para escenarios futuros.
- `LearningProgress`, `QuizAttempt`, `Assignment`: progreso/intentos/asignaciones.
- `TestAttempt`: intentos del test con moda, total, aciertos, puntuación, aprobación, respuestas
  JSON y fechas.
- `AuditEvent`: acciones de autenticación, contenido, revisión y usuarios.

### Flujo editorial

1. Autor crea/edita y guarda borrador.
2. Envía a revisión (`IN_REVIEW`).
3. Revisor distinto del autor aprueba (`APPROVED`), rechaza (`REJECTED`) o solicita
   cambios (`CHANGES_REQUESTED`).
4. ADMIN publica la versión aprobada (`PUBLISHED`) y la vincula como publicada.
5. Toda modificación posterior de una versión publicada crea una nueva versión en borrador
   y vuelve al flujo.

**Publicación masiva:** un ADMIN puede enviar a revisión, aprobar (salvo autores) y publicar
todos los módulos procesables desde el panel o la revisión. Omite módulos ya publicados, vacíos
o cuyo autor sea el propio ADMIN, y registra cada paso en auditoría.

## Test y práctica

- La ruta `/test` es disponible para usuarios autenticados. La práctica usa las 60 preguntas del
  banco (3 por módulo) y da retroalimentación inmediata; al finalizar muestra el resultado y el
  repaso. La práctica no se persiste.
- El test usa 20 preguntas (una por módulo, `order = 1`), sin retroalimentación intermedia. Al
  enviarlo, el servidor recalcula aciertos y puntuación, aplica el umbral del 70% y persiste el
  intento en `TestAttempt` con las respuestas y el repaso.
- El banco de preguntas vive en `lib/content/questions.ts` (60 preguntas, 4 opciones y una
  correcta por pregunta). `prisma/seed.ts` y `scripts/seed-questions.ts` lo cargan en las versiones
  publicadas. Para recargar preguntas sin reescribir módulos: `npx tsx scripts/seed-questions.ts`.
- Las opciones del test no incluyen la marca de respuesta correcta en el cliente; la práctica sí,
  para mostrar la retroalimentación. El resultado del test se obtiene solo después del envío.
- El umbral y la lógica de evaluación están en `lib/questions.ts`; la acción de envío está en
  `lib/actions/test.ts`.

> Nota: la especificación original describía un banco en `data/questions.json`; aquí la fuente de
> datos es Prisma y `lib/content/questions.ts`, con 60 preguntas.

## Permisos

| Acción | STUDENT | EDITOR | REVIEWER | ADMIN |
|---|---|---|---|---|
| Ver módulos publicados asignados/disponibles | Sí | Sí | Sí | Sí |
| Editar contenidos | No | Sí | No | Sí |
| Enviar a revisión | No | Sí | No | Sí |
| Revisar/probar | No | No | Sí | Sí |
| Responder práctica o test | Sí | Sí | Sí | Sí |
| Aprobar (no propio) | No | No | Sí | Sí |
| Publicar | No | No | No | Sí |
| Archivar módulo | No | No | No | Sí |
| Asignar/quitar módulos | No | No | No | Sí |
| Gestionar usuarios/roles | No | No | No | Sí |

Las comprobaciones están en Server Actions y páginas; los roles del cliente no son
suficientes.

## Pruebas y verificación

```bash
npm run typecheck
npm test
npm run build
```

Pruebas incluidas: importación de los 20 módulos, identificadores estables, saneado de
Markdown/HTML, IDs de encabezados e índice, hash/verificación de contraseñas, integridad del
banco de 60 preguntas (3 por módulo, 4 opciones y una correcta) y cálculo de puntuaciones del
quiz. Se recomienda añadir pruebas de integración de permisos y flujo editorial en Fase 6.

## Seguridad: estado y límites

Implementado:

- hash scrypt de contraseñas, sin texto claro;
- sesiones con token aleatorio y hash en BD, cookie HttpOnly/SameSite/Secure en prod;
- bloqueo simple de fuerza bruta por correo/IP en memoria (por proceso; para múltiples
  instancias usar Redis o similar);
- autorización server-side y bloqueo de autor para aprobar su contenido;
- saneado de Markdown y rechazo de HTML/activos;
- auditoría de login, fallos, guardado, revisión, publicación y usuarios;
- sin cookies de análisis ni dependencias innecesarias.

No implementado / límites:

- recuperación de cuenta por correo, 2FA y políticas de contraseña fuera del mínimo;
- rate limiting distribuido y límites por API;
- HTTPS/CSP/Cabeceras en producción (la app funciona en local; hay que configurarlas en el
  hosting);
- copias de seguridad y pruebas de restauración;
- migración automática a PostgreSQL y despliegue;
- el visor PDF y el editor avanzado de evaluaciones, fuera de esta fase.

No incluyas secretos en el repositorio. `.env` está ignorado por Git; `.env.example` solo
tiene placeholders.

## Accesibilidad y diseño

- Diseño propio: navy `#12335B`, primario `#1769AA`, superficies y textos con contraste
  orientado a WCAG 2.2 AA. Estilos CSS propios (sin Tailwind, para no romper el diseño).
- Animaciones sutiles de entrada y hover, con respeto a `prefers-reduced-motion`.
- Navegación por teclado, salto al contenido, foco visible, labels, `aria-current`,
  `aria-progressbar` y mensajes de estado con `role`.
- Tema claro/oscuro y layout responsive; menú lateral horizontal en móvil.
- Contenido en español; los textos de interfaz admiten ES/EN mediante cookie, pero el
  contenido educativo sigue en español hasta traducción revisada.

## Decisiones pendientes (no inventadas)

Identidad visual definitiva; público/privado; registro abierto vs invitación; quién edita/
revisa/aprueba; doble control obligatorio; idiomas adicionales; política de reintentos y
certificado interno o ninguno; exportaciones; conservación; hosting y ubicación de datos;
textos legales y canales reales.

## Estructura

```
app/                  rutas y páginas (student/admin)
components/           navegación, tema, idioma, progreso, runner de quiz
lib/                  autenticación, sesiones, autorización, Markdown, parser, acciones
lib/content/          banco de 60 preguntas por módulo
prisma/               esquema, migraciones y seed
scripts/              seeds auxiliares (por ejemplo, preguntas)
docs/                 paquete normativo original (borradores) y especificación
tests/                pruebas unitarias
```

El paquete `docs/Integrity_Academy_Normativa_MD` contiene los 20 borradores y la plantilla.
No se incluye ningún PDF de GE ni material de marca.