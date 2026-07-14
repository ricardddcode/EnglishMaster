// Loader de pantalla completa mostrado mientras se resuelve la sesión/datos
export default function Loader() {
  return (
    <div className="em-loader-overlay">
      <div className="text-center">
        <div className="em-loader-spinner mx-auto mb-3"></div>
        <p className="text-em-blue fw-semibold mb-0">Cargando English Master...</p>
      </div>
    </div>
  )
}
