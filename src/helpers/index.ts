export const formatearNumeros = (cantidad: number) => {
    return new Intl.NumberFormat('pen-PE', {
        style: "currency",
        currency: 'PEN'
    }).format(cantidad)
}