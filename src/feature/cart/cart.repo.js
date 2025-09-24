import { getDB } from '../../config/mongodb.js';
import { ObjectId } from 'mongodb';

export default class CartItemRepository {
    constructor() {
        this.collection = 'cart';
    }
  async add(productID,userID,quantity) {
    try{
      const db = getDB();
      const collection = db.collection(this.collection);
      const id = await this.getNextCounter(db);

      await collection.updateOne({
        productID:new ObjectId(productID),
        userID:new ObjectId(userID),
      },{
        $setOnInsert: {id:id},
        $inc: {quantity: parseInt(quantity)}
      },{
        upsert:true
      });
    } catch (error) {
      console.log(error);
      throw new ApplicationError('Error adding item to cart',500);
    }
  }

      async get(userID){
        try{
        const db = getDB();
        const collection = db.collection(this.collection);
        return await collection.find({userID: new ObjectId(userID)}).toArray();
        }catch(err){
            console.log(err);
            throw new ApplicationError("Something went wrong with database", 500);
        }
    }

    async delete(userID, cartItemID){
        try{
        const db = getDB();
        const collection = db.collection(this.collection);
        const result = await collection.deleteOne({_id: new ObjectId(cartItemID), userID:  new ObjectId(userID)});
        return result.deletedCount>0;
        }catch(err){
            console.log(err);
            throw new ApplicationError("Something went wrong with database", 500);
        }
    }
    async getNextCounter(db){
     const resultDocument = await db.collection('counters').findOneAndUpdate({ _id: 'cart' }, 
        { $inc: { value: 1 } },
         { returnDocument: 'after'});
         console.log(resultDocument)
      return resultDocument.value.value;
    }
}