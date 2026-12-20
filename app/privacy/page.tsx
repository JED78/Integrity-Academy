import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacidad · Integrity Academy",
};

export default function PrivacyPage() {
  return (
    <div className="content-narrow">
      <h1>Privacidad</h1>

      <div className="note" role="note">
        Este documento es una orientación de diseño, no un texto legal definitivo. Debe revisarse por responsable de
        protección de datos y legal antes de cualquier uso real.
      </div>

      <h2>Datos que se tratan</h2>
      <ul>
        <li>Datos de cuenta: correo, nombre visible, contraseña con hash y estado de la cuenta.</li>
        <li>Datos de formación: módulos asignados o disponibles, progreso e intentos de evaluación.</li>
        <li>Registros de auditoría de accesos y acciones administrativas relevantes, con datos mínimos.</li>
        <li>Preferencias de idioma y tema almacenadas localmente en el navegador.</li>
      </ul>

      <h2>Finalidad y base jurídica</h2>
      <p>
        Los datos se usan para dar acceso a la formación, mostrar el progreso personal, gestionar contenidos y
        registrar auditoría. La base jurídica aplicable (por ejemplo, ejecución de servicios, interés legítimo o
        obligación legal) debe determinarse y documentarse por la organización que despliegue la plataforma.
      </p>

      <h2>Datos que no se solicitan</h2>
      <p>
        No se solicitan datos sensibles para completar cursos, ni se pide a los alumnos revelar experiencias
        personales o identidades de compañeros. No se usan resultados para decisiones laborales automatizadas.
        No se muestran rankings públicos ni el progreso individual de otras personas.
      </p>

      <h2>Conservación y derechos</h2>
      <p>
        Los plazos de conservación, el borrado y los procedimientos para ejercer derechos deben definirse por la
        organización y revisarse conforme al RGPD y la normativa aplicable. No se incluyen datos de contacto ficticios
        ni canales de denuncia simulados.
      </p>

      <h2>Seguridad y transferencia</h2>
      <p>
        Se prevén contraseñas con hash moderno, sesiones seguras, control de acceso por rol, sanitización de
        contenidos y auditoría. El despliegue, la ubicación de los datos y las transferencias requieren análisis
        específico antes de producción.
      </p>

      <p className="small muted">
        <a href="/about">Acerca de</a> · <a href="/terms">Términos de uso</a>
      </p>
    </div>
  );
}