//CASOS DE USOS DOS ITENS

// -> criar iten com subtotal
async function creatItem(name, price, quantity) {
   return{
    name,
    price,
    quantity,
    subtotal: () => price * quantity,
   };
}

export default creatItem