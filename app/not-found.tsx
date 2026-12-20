import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="content-narrow">
      <h1>No encontrado</h1>
      <p className="muted">La página o el módulo solicitado no está disponible o no existe.</p>
      <p>
        <Link className="btn btn-primary" href="/">Volver al inicio</Link>
      </p>
    </div>
  );
}