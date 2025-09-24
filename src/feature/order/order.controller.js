import OrderRepository from './order.repo.js';
export default class OrderController{
    constructor() {
        this.orderRepo=new OrderRepository();
}
    async placeOrder(req,res,next){
        try{
            const userID=req.userID;
            await this.orderRepo.placeOrder(userID);
            res.status(201).send("Order placed successfully");
        }catch(error){
            console.log(error);
            return res.status(200).send("Something went wrong");
        }
    }
}