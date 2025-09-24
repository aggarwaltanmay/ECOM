
import CartItemModel from "./cart.model.js";
import CartItemRepository from "./cart.repo.js";
import { ApplicationError } from "../../error handler/error.js";

export class CartItemsController{
    constructor(){
        this.CartItemRepository = new CartItemRepository();
    }
    async add(req,res){
        try{
        const {productID, quantity } = req.query;
        const userID = req.userId;
        await this.CartItemRepository.add(productID,userID,quantity);
        res.status(201).send("cart is created");
    } catch (error) {
        console.log(error);
        return res.status(200).send('Internal Server Error');
    }
}
    // async getAllItems(req,res){
    //     try{
    //         const userID = req.userID;
    //         const items = await this.CartItemRepository.getAllItems(userID);
    //         return res.status(200).send(items);
    //     }catch(err){
    //         console.log(err);
    //         return res.status(200).send("Something went wrong");
    //        }   
    // }

    async getAllItems() {
  try {
    const db = getDB();
    const collection = db.collection(this.collection);
    return await collection.find().toArray();
  } catch (err) {
    console.error(err);
    throw new ApplicationError("Something went wrong with database", 500);
  }
}

    async delete(req,res){
        const userID = req.userID;
        const cartItemID = req.params.id;
        const isDeleted = await this.CartItemRepository.delete(
            userID,
            cartItemID
        );
        if (!isDeleted) {
            return res.status(404).send("Item not found");
        }
        return res
        .status(200)
        .send('Cart item is removed');
    }
}