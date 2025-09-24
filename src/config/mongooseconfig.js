// import mongoose from "mongoose";
// import dotenv from "dotenv";

// dotenv.config();

// const url = process.env.DB_URL;
// console.log("Mongoose URL: " + url);

// export const ConnectUsingMongoose = async () => {
//   try {
//     await mongoose.connect(url); // no need for extra options in Mongoose 6+
//     console.log("✅ Connected to MongoDB");
//   } catch (error) {
//     console.error("❌ Error connecting to MongoDB:", error);
//   }
// };
import mongoose from "mongoose";
import dotenv from "dotenv"
import {CategorySchema} from "../feature/product/category.schema.js"

 dotenv.config();
 const url = process.env.DB_URL;

export const ConnectUsingMongoose = async () => {
  try {
    await mongoose.connect(url ,{
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("Mongodb connected using mongoose");
        addCategories()
    }catch(err){
        console.log("Error while connecting to db");
        console.log(err);
    }
}



async function addCategories(){
    const CategoryModel = mongoose.model("Category", CategorySchema);
    const categories = CategoryModel.find();
    if(!categories || (await categories).length==0){
        await CategoryModel.insertMany([{name:'Books'}, {name:'Clothing'},{name:'Electronics'}])
    }
    console.log("Categories added");
}