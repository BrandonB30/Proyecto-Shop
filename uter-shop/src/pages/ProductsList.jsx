import { Link } from 'react-router-dom'
import products from '../shared/products.js'

function ProductsList() {
  return (
    <div className="row">
      {products.map((p) => (
        <div className="col-md-4 mb-4" key={p.id}>
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">{p.name}</h5>
              <p className="card-text">{p.description}</p>
              <p className="fw-bold">${p.price}</p>
              <Link to={`/products/${p.id}`} className="btn btn-primary">
                Ver detalle
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ProductsList
