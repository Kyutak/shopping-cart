import { addItem } from "./services/cart.js";
import creatItem from "./services/item.js";
import * as cartService from "./services/cart.js";

const myCart = [];
const myWishList =[];

console.log("Welcome to your TheStore cart!");

//criar dois itens
const item1 = await creatItem("hotwheels ferrari", 20.99, 1);
const item2 = await creatItem("hotwheels Mercedes", 39.99, 3);

//adição de itens
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);

await cartService.displayCart(myCart);

//deletar itens
// await cartService.deleteItem(myCart, item2.name);
// await cartService.deleteItem(myCart, item1.name);


await cartService.calculateTotal(myCart);
