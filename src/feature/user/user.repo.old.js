import { getDB } from "../../config/mongodb.js";
import { ApplicationError } from "../../error handler/error.js";

class UserRepository {
  constructor() {
    this.collection = "users";
  }
   async signUp(newUser) {
    try{
      const db = getDB();
      const collection = db.collection(this.collection);
      await collection.insertOne(newUser);
      return newUser;
    }catch(err){
      console.log(err);
      throw new ApplicationError("Failed to sign up user",500);
    }
  }


        async findByEmail(email) {
        try{
          // 1. Get the database
        const db = getDB();
        // 2. Get the collection
        const collection = db.collection(this.collection);
        
        // 3. Find the document.
        return await collection.findOne({email});
        } catch(err){
          console.log(err);
          throw new ApplicationError("Something went wrong with database", 500);
        }
      }
}
export default new UserRepository();











