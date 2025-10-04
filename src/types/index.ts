export type productosType = {
    id: number
    nombre: string
    precio: number
    imagen: string
}

export type cartItem = productosType & {
    cantidad: number
}