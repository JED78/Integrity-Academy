# Prompt para crear Integrity Academy versión Web (HTML/JS)

Copia y pega este prompt en otra IA:

---

Crea una aplicación web offline (HTML + CSS + JavaScript vanilla, sin framework) llamada **Integrity Academy**, una plataforma de formación en ética empresarial para Windows. Requisitos:

## Estructura del proyecto
- `index.html` — punto de entrada
- `css/style.css` — estilos
- `js/app.js` — lógica principal
- `js/i18n.js` — catálogos de traducción ES/EN
- `data/modules.json` — 20 módulos (IA-01 a IA-20) con metadatos y rutas a los archivos de contenido
- `data/questions.json` — 60 preguntas (3 por módulo, status: draft)
- `data/scenarios.json` — escenarios (vacíos hasta revisión)
- `data/glossary.json` — glosario (vacío hasta revisión)
- `data/flashcards.json` — flashcards (vacíos hasta revisión)
- `content/` — archivos de contenido por módulo (copia de `C:\ProyectosIA\GE SPIRIT\doc\Integrity_Academy_Normativa/`)

## Contenido de los 20 módulos (desde archivos markdown)
Cada módulo debe cargar su contenido desde el archivo markdown correspondiente en `content/`:
- Español: `content/01-fundamentos-de-integridad.md` a `content/20-seguridad-fisica-y-canal-de-integridad.md`
- Inglés: `content/01-fundamentos-de-integridad-en.md` a `content/20-seguridad-fisica-y-canal-de-integridad-en.md` (cuando existan)

Cada módulo en `modules.json` debe tener: id, title, subtitle, description, identifier, version, status, language, objective, generalRule, expectedConducts, prohibitedConducts, redFlags, howToAct, caseStudy (situation, response), checklist, metadata, y `contentFile` (ruta al archivo .md en el idioma activo).

Los 20 módulos son: Fundamentos de integridad, Toma de decisiones éticas, Conflictos de intereses, Anticorrupción y soborno, Regalos hospitalidad y cortesías, Información confidencial y datos, Ciberseguridad y uso de tecnología, Competencia justa, Relaciones con terceros, Controles financieros y registros, Fraude y mala conducta, Respeto y lugar de trabajo, Seguridad y salud, Medio ambiente y responsabilidad, Derechos humanos, Relaciones con gobiernos y sector público, Comercio internacional y sanciones, Calidad y seguridad de productos, Propiedad intelectual e información privilegiada, Seguridad física y canal de integridad.

## Internacionalización (i18n)
- Idioma por defecto: español (es-ES).
- Catálogos separados: es-ES.json y en-US.json con claves para: app, common, language, modules, moduleDetail, home, cards, documents, glossary, flashcards, simulator, progress, redFlags.
- Botón para cambiar idioma ES/EN en la cabecera del contenido principal.
- Al cambiar idioma, recargar el contenido de los módulos desde el archivo .md correspondiente (español o inglés).
- Todas las cadenas de la UI deben usar `t("clave")` del catálogo activo.

## Interfaz de usuario
- **Sidebar izquierda** (fijo, ~260px): logo "INTEGRITY ACADEMY", enlaces de navegación: Inicio, Módulos, Evaluaciones, Simulador, Red flags, Documentos, Flashcards, Glosario, Mi progreso. Botón modo claro/oscuro.
- **Contenido principal (derecha)**: secciones que se muestran/ocultan según la navegación activa.
- **Sección por defecto al cargar**: Módulos.
- **Tema**: dos modos (claro/oscuro) con colores navy (#12335B), primary (#1769AA), surface (#FFFFFF), text (#172B4D), muted (#5D708C).

## Secciones requeridas
1. **Inicio**: tarjetas resumen (módulos, preguntas, simulaciones, progreso), principio ético destacado.
2. **Módulos**: lista de los 20 módulos con orden, título, descripción y estado. Al clic en uno, abre el detalle del módulo con todo el texto cargado desde el archivo .md en el idioma activo (objetivo, regla general, conductas esperadas/prohibidas, señales de alerta, cómo actuar, caso práctico, checklist) y botón "Volver".
3. **Evaluaciones**: quiz con preguntas de opción múltiple (solo las aprobadas; hoy 0, mostrar estado vacío). Puntuación, siguiente pregunta, resultado final.
4. **Simulador**: escenarios ramificados (hoy 0, mostrar estado vacío).
5. **Red flags**: lista vacía con mensaje de contenido pendiente de revisión.
6. **Documentos**: importar PDF local, visor básico, lista de importados.
7. **Flashcards**: lista vacía con mensaje pendiente.
8. **Glosario**: lista vacía con mensaje pendiente.
9. **Mi progreso**: intentos, puntuación media, errores de revisión, botón exportar reporte JSON.

## Reglas técnicas
- JavaScript vanilla (ES6+), sin dependencias externas ni framework.
- Funcionamiento 100% offline (localStorage para progreso, archivos JSON y Markdown embebidos).
- Diseño responsive mínimo (funciona en escritorio Windows).
- Accesibilidad básica: etiquetas ARIA, contraste, navegación por teclado.
- Código comentado en castellano.
- Validación de que los 20 módulos y 60 preguntas existen al cargar.
- Parseo básico de Markdown para mostrar el contenido de los módulos (títulos, negritas, listas, párrafos).

## Entregables
- Todo el código en archivos separados con rutas claras.
- Instrucciones para abrir `index.html` en cualquier navegador.
- No usar imágenes ni logos protegidos (texto únicamente).

---

¿Quieres que lo guarde como archivo en el proyecto?
