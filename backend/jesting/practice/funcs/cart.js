// addItem(cart, item) 
// returns a new array with the item added, without changing the original cart. 
// If an item with the same id is already there, it increases that item's qty instead of adding a duplicate.

// removeItem(cart, id) returns a new array without that item. It throws "Item not found" if the id isn't in the cart.
// getTotal(cart) returns the sum of price * qty, or 0 for an empty cart.

const cartItems = [{ id: 1, name: "Pen", price: 10, qty: 2 }, { id: 2, name: "Pencil", price: 5, qty: 10 }]

function addItem(cart, item){
    // let maxId = 0;
    for (let i = 0; i < cart.length; i++){
        // && cart[i].name === item.name && cart[i].price === item.price
        if (cart[i].id === item.id ){
            cart[i].qty += item.qty
            return cart;
        }
        // maxId = i;
    }
    cart.push(item);
    return cart;
}

function removeItem(cart, id){

    for (let i = 0; i < cart.length; i++){
        if (cart[i].id === id){
            cart.pop(cart[i]);
            return cart;
        }
    }
    throw new Error("Item not found");
    
}

function getTotal(cart){
    const len = cart.length
    if ( len === 0 ) return 0
    else {
        const sum = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
        return sum
    }
}

export default { getTotal, addItem, removeItem }
