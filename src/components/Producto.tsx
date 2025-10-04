import { formatearNumeros } from "../helpers"
import type { productosType } from "../types"

type ProductoProp = {
    producto: productosType
    agregarProducto: (item: productosType) => void
}

export default function Producto({ producto, agregarProducto }: ProductoProp) {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
            <img src={producto.imagen} className="w-full h-48 object-cover" />
            <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{producto.nombre}</h3>
                <p className="text-2xl font-bold text-blue-600 mb-4">{formatearNumeros(producto.precio)}</p>
                <button onClick={() => agregarProducto(producto)} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Agregar al Carrito
                </button>
            </div>
        </div>
    )
}
