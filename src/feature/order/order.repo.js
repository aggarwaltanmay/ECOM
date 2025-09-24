import { getDB } from '../../config/mongodb.js';
import { ObjectId } from 'mongodb';
 import OrderModel from '../order/order.model.js';
 import { ApplicationError } from '../../error handler/error.js';

export default class OrderRepository {
    constructor() {
        this.collection = 'orders';
    }

//     async placeOrder(userID) {
//         try{
//         const client = getDB().client;
//         const session = client.startSession();
//         const db = getDB();
//         session.startTransaction();
//         // 1. Get cartitems and calculate total amount.
//         const items = await this.getTotalAmount(userID, session);
//         const finalTotalAmount = items.reduce((acc, item)=>acc+item.totalAmount, 0)
//         console.log(finalTotalAmount);
        
//         // 2. Create an order record.
//         const newOrder = new OrderModel(new ObjectId(userID), finalTotalAmount, new Date());
//         await db.collection(this.collection).insertOne(newOrder, {session});
        
//         // 3. Reduce the stock.
//         for(let item of items){
//             await db.collection("products").updateOne(
//                 {_id: item.productID},
//                 {$inc:{stock: -item.quantity}},{session}
//             )
//         }
//         throw new Error("Something is wrong in placeOrder");
//         // 4. Clear the cart items.
//         await db.collection("cart").deleteMany({
//             userId: new ObjectId(userID)
//         },{session});
//         return;
//     }
//     catch(err){
//         console.log(err);
//         throw new ApplicationError("Something went wrong with database", 500);
//     }
// }

async placeOrder(userID) {
  const client = getDB().client;
  const session = client.startSession();
  const db = getDB();

  try {
    session.startTransaction();

    // 1. Get cart items and calculate total amount
    const items = await this.getTotalAmount(userID, session);
    const finalTotalAmount = items.reduce((acc, item) => acc + item.totalAmount, 0);
    console.log("Total Amount:", finalTotalAmount);

    // 2. Create an order record
    const newOrder = new OrderModel(new ObjectId(userID), finalTotalAmount, new Date());
    await db.collection(this.collection).insertOne(newOrder, { session });

    // 3. Reduce the stock
    for (let item of items) {
      await db.collection("products").updateOne(
        { _id: item.productID },
        { $inc: { stock: -item.quantity } },
        { session }
      );
    }

    // 4. Clear the cart items
    await db.collection("cart").deleteMany(
      { userId: new ObjectId(userID) },
      { session }
    );

    // ✅ Commit transaction
    await session.commitTransaction();

    return { success: true, message: "Order placed successfully" };
  } catch (err) {
    console.error("PlaceOrder Error:", err);

    // ❌ Abort transaction if error
    await session.abortTransaction();

    throw new ApplicationError("Something went wrong with database", 500);
  } finally {
    // Always end session
    session.endSession();
  }
}
    async getTotalAmount(userID,session) {
        const db = getDB();
        const items = await db.collection('cart').aggregate([
            { $match: { userID: new ObjectId(userID) } 
        },
            {
                $lookup: {
                    from: 'products',
                    localField: 'productID',
                    foreignField: '_id',
                    as: 'productDetails'
                }
            },
            {
                $unwind: '$productDetails'
            },
            { 
                $addFields: {
                    "totalPrice": { $multiply: ['$quantity', '$productDetails.price'] }
                }
            }
        ], {session}).toArray();
        return items;
    }
}
