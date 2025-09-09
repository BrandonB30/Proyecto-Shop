import { useParams, Link } from 'react-router-dom'
import products from '../shared/products.js'

function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id))

  if (!product) {
    return (
      <div className="alert alert-danger">
        Producto no encontrado. <Link to="/products">Volver</Link>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <p className="card-text">{product.description}</p>
        <p className="fw-bold">${product.price}</p>
        <Link to="/products" className="btn btn-secondary">
          Volver a productos
        </Link>
      </div>
    </div>
  )
}

export default ProductDetail
