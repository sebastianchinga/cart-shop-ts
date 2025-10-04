import { useEffect, useState } from "react"
import Header from "./components/Header"
import Hero from "./components/Hero"
import db from "./data/db"
import type { productosType } from "./types"
import Producto from "./components/Producto"
import useCart from "./hooks/useCart"
import Cart from "./components/Cart"

function App() {

  const [productos, setProductos] = useState<productosType[]>([])
  const [cart, setCart] = useState(false)
  const { cartProducto, agregarProducto, incrementarCantidad, decrementarCantidad, eliminarProducto, vaciarCarrito, totalAmount } = useCart();

  useEffect(() => {
    setProductos(db)
  }, [])

  const openCart = () => setCart(true);
  const closeCart = () => setCart(false);

  return (
    <>
      <Header
        cartProducto={cartProducto}
        openCart={openCart}
      />

      <Hero />

      {/* Listado de productos */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Nuestros Productos</h2>

        <div id="productGrid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productos.map(producto => (
            <Producto
              key={producto.id}
              producto={producto}
              agregarProducto={agregarProducto}
            />
          ))}

        </div>
      </main>

      {/* Contenido del cart */}
      <div className={`fixed inset-0 bg-black/50 z-50 ${!cart && 'hidden'}`}>
        <Cart
          closeCart={closeCart}
          productos={cartProducto}
          incrementarCantidad={incrementarCantidad}
          decrementarCantidad={decrementarCantidad}
          eliminarProducto={eliminarProducto}
          vaciarCarrito={vaciarCarrito}
          totalAmount={totalAmount}
        />
      </div>

    </>
  )
}

export default App
