function Home() {
  return (
    <div className="p-5 mb-4 bg-light rounded-3">
      <div className="container-fluid py-5">
        <h1 className="display-5 fw-bold">Bienvenido a Uter Shop</h1>
        <p className="col-md-8 fs-4">
          Encuentra los mejores productos al mejor precio.
        </p>
        <a href="/products" className="btn btn-primary btn-lg">
          Ver Productos
        </a>
      </div>
    </div>
  )
}

export default Home
