import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Acerca de · Integrity Academy",
};

export default function AboutPage() {
  return (
    <div className="content-narrow">
      <h1>Acerca de Integrity Academy</h1>

      <div className="note" role="note">
        <strong>Plataforma independiente.</strong> Integrity Academy es una plataforma independiente de formación en
        ética e integridad. No está afiliada ni respaldada por GE. Sus materiales son educativos y originales, y no
        sustituyen el asesoramiento jurídico ni las políticas aprobadas por cada organización.
      </div>

      <h2>Qué es</h2>
      <p>
        Es una aplicación de formación para organizar módulos de ética y cumplimiento, contenidos educativos,
        evaluaciones y progreso individual. La identidad visual, los contenidos y la interfaz son propios.
      </p>

      <h2>Qué no es</h2>
      <ul>
        <li>No es un producto oficial, filial, asociado, aprobado ni patrocinado por GE.</li>
        <li>No es asesoramiento jurídico ni una política corporativa aprobada.</li>
        <li>No acredita competencias frente a terceros ni sustituye una certificación externa.</li>
        <li>No incluye un canal de denuncias real ni simula un canal inexistente.</li>
      </ul>

      <h2>Contenido y estado editorial</h2>
      <p>
        Los módulos disponibles son material educativo en borrador hasta que una persona con permisos lo revise y
        apruebe. La publicación requiere un flujo explícito: borrador, revisión, decisión y publicación. Un autor no
        aprueba su propio contenido.
      </p>
      <p className="small muted">
        La evaluación, los escenarios, el glosario, las flashcards y el visor de PDF local se integrarán por fases.
        Este sitio no distribuye ni aloja documentos de terceros.
      </p>

      <h2>Privacidad y datos</h2>
      <p>
        El tratamiento de datos personales se describe en la página de privacidad. Cualquier implantación debe revisar
        la base jurídica, la conservación y los derechos aplicables antes de su uso real.
      </p>

      <h2>Decisiones pendientes</h2>
      <ul className="small">
        <li>Marca e identidad visual definitiva.</li>
        <li>Modo de despliegue y ubicación de los datos.</li>
        <li>Política de conservación y borrado del progreso.</li>
        <li>Textos legales definitivos y canales reales de consulta o denuncia.</li>
      </ul>

      <p className="small muted">
        <a href="/privacy">Privacidad</a> · <a href="/terms">Términos de uso</a>
      </p>
    </div>
  );
}