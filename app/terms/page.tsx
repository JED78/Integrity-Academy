import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos de uso · Integrity Academy",
};

export default function TermsPage() {
  return (
    <div className="content-narrow">
      <h1>Términos de uso</h1>

      <div className="note" role="note">
        Este texto es un borrador funcional. Debe revisarse y aprobarse jurídicamente antes de su publicación.
      </div>

      <h2>Uso educativo</h2>
      <p>
        Integrity Academy es una plataforma de formación educativa. Los contenidos son material original en borrador
        hasta su revisión y aprobación, y no constituyen asesoramiento jurídico, contable ni una política corporativa
        aprobada.
      </p>

      <h2>Cuentas y accesos</h2>
      <p>
        Los usuarios deben mantener credenciales seguras y no compartir sus cuentas. El acceso por rol limita las
        funciones de administración, edición y revisión. La ocultación de interfaces no sustituye el control de
        acceso en el servidor.
      </p>

      <h2>Contenido y propiedad</h2>
      <p>
        Los contenidos y la interfaz propias de la plataforma se usan para formación. No se distribuyen documentos
        de terceros ni materiales con derechos protegidos. El visor de PDF previsto solo trabajará con archivos
        locales que el usuario confirme que puede utilizar.
      </p>

      <h2>Evaluaciones y resultados</h2>
      <p>
        Los resultados sirven para aprendizaje y retroalimentación. No acreditan contra certificaciones externas y no
        deben usarse como única base para decisiones laborales. Una constancia interna, si se crea, indicará emisor y
        criterios reales.
      </p>

      <h2>Límites</h2>
      <p>
        La plataforma no garantiza la idoneidad legal o regulatoria de los contenidos para una organización concreta.
        Cada organización debe adaptar y validar el material antes de su uso. La plataforma no incluye un canal de
        denuncias real y no simula uno.
      </p>

      <h2>Cambios</h2>
      <p>
        Estos términos pueden actualizarse. La versión vigente deberá fecharse y comunicarse conforme a la política
        de la organización.
      </p>

      <p className="small muted">
        <a href="/about">Acerca de</a> · <a href="/privacy">Privacidad</a>
      </p>
    </div>
  );
}