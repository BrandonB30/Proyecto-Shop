import { Outlet } from 'react-router-dom'

function ProductsLayout() {
  return (
    <div>
      <h2 className="mb-4">Nuestros Productos</h2>
      <Outlet /> {/* Aquí se renderizan ProductsList o ProductDetail */}
    </div>
  )
}

export default ProductsLayout
