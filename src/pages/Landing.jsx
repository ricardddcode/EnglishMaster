import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div>
      <section className="em-hero section-py">
        <div className="container position-relative">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6 em-fade-in">
              <h1 className="display-5 fw-bold mb-3">
                Bienvenido a <span className="text-em-yellow">EnglishMaster</span>
              </h1>
              <p className="fs-5 text-white-50 mb-4">
                Practica inglés con ejercicios interactivos y un plan de estudio simple.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <button className="btn btn-em-accent btn-lg" onClick={() => navigate('/register')}>
                  Comenzar ahora <i className="bi bi-arrow-right ms-1"></i>
                </button>
                <button className="btn btn-outline-light btn-lg rounded-pill" onClick={() => navigate('/login')}>
                  Iniciar sesión
                </button>
              </div>
            </div>
            <div className="col-lg-6 em-fade-in">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80"
                alt="Estudiante aprendiendo inglés en línea"
                className="img-fluid rounded-4 shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

