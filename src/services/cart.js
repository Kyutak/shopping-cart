//possíveis ações do carrinho

//CASOS DE USO
// 👌adicionar item
async function addItem(userCart, item) {
    userCart.push(item);
}

//calcular o total👌
async function calculateTotal(userCart) {
    console.log("\n TheStore cart Total is only: ");

    const result = userCart.reduce((total, item)=> total + item.subtotal(), 0);
    console.log(` 🛒Total ${result}`);
}

//deletar item👌
async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name); 


    if(index !== -1){
        userCart.splice(index, 1);
    }
}

//remover um item
/*async function removeItem(userCart, index) {
    //transforma o visual pra back
    const deleteIndex = index - 1;
   
    //é maior do que zero e menor que o tamanhod do carrinho
    if( index >= 0 && index <  userCart.length){
        userCart.splice(index, 1);
    }
}*/

//remover um item👌
async function removeItem(userCart, item) {
    //transforma o visual pra back
    const indexFound = userCart.findIndex((p) => p.name === item.name);
    
    if (indexFound == -1){
        console.log("item não encontrado");
        return;
    }
    //3. item > 1 subtrair 1 item, item = 1 delet
    if(userCart[indexFound].quantity > 1){
        userCart[indexFound].quantity -= 1;
        return;
    }

    //4.
    if(userCart[indexFound].quantity == 1){
        userCart.splice(indexFound, 1);
        return;
    }
}
  

async function displayCart(userCart) {
    console.log ("\nTheStore cart list:")
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} ! ${item.quantity}x ! Subtotal = ${item.subtotal()}`);
    });
}

export {
  addItem,
  calculateTotal,
  deleteItem,
  removeItem,
  displayCart,
}