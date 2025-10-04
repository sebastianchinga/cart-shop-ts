import { useState } from "react"
import type { cartItem, productosType } from "../types";

const useCart = () => {

    const [cartProducto, setCartProducto] = useState<cartItem[]>([]);

    const agregarProducto = (producto: productosType) => {
        const itemExiste = cartProducto.find(p => p.id === producto.id);

        if (itemExiste) {
            const newArray = cartProducto.map(p => p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p);
            setCartProducto(newArray);
        } else {
            const newItem: cartItem = { ...producto, cantidad: 1 }
            setCartProducto([...cartProducto, newItem])
        }
    }

    const incrementarCantidad = (producto: cartItem) => {
        const newArray = cartProducto.map(item => item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item);
        setCartProducto(newArray);
    }

    const decrementarCantidad = (producto: cartItem) => {
        const newArray = cartProducto.map(item => item.id === producto.id ? { ...item, cantidad: item.cantidad - 1 } : item);
        setCartProducto(newArray);
    }

    const eliminarProducto = (producto: cartItem) => {
        setCartProducto(cartProducto.filter(item => item.id !== producto.id));
    }

    const vaciarCarrito = () => {
        setCartProducto([]);
    }

    const totalAmount = () => {
        const total = cartProducto.reduce((total, item) => total + (item.cantidad * item.precio), 0);
        return total
    }

    return {
        cartProducto,
        agregarProducto,
        incrementarCantidad,
        decrementarCantidad,
        eliminarProducto,
        vaciarCarrito,
        totalAmount
    }
}

export default useCart