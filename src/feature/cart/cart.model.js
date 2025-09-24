export default class CartItemModel{
    constructor(userID, productID, quantity,id) {
        this.userID = userID;
        this.productID = productID;
        this.quantity = quantity;
        this.id = id;
    }
    static add(productID,userID,quantity){
        const cartItem = new CartItemModel(userID,productID, quantity);
        cartItem.id = cartItems.length + 1;
        cartItems.push(cartItem);
        return cartItem;
    }

    static getAllItems(userID) {
        return cartItems.filter(item => item.userID === userID);
    }

    static delete(cartItemID, userID) {
        const cartItemIndex = cartItems.findIndex(item => item.id === cartItemID);
        if (cartItemIndex == -1) {
            return "Item not found";
        }else{
        cartItems.splice(cartItemIndex, 1);
        }
        return false;
    }
}

var cartItems =[
    new CartItemModel(1,2,1,1),
    new CartItemModel(1,1,2,2)
];