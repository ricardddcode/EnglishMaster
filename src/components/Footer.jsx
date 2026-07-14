export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-auto py-4">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 mb-2 mb-md-0">
            <div className="fw-semibold">EnglishMaster</div>
            <div className="small text-white-50">
              Aprende inglés con ejercicios interactivos y un plan de estudio claro.
            </div>
          </div>
          <div className="col-md-6 text-md-end small text-white-50">
            © {new Date().getFullYear()} EnglishMaster. Todos los derechos reservados.
          </div>
        </div>
      </div>
    </footer>
  )
}

