import {ObjectId} from "mongodb";
import {getDB} from "../../../config/mongodb.js";
import {ApplicationError} from "../../../error handler/error.js";
import mongoose from "mongoose";
import { productSchema } from "../product.schema.js";
import { reviewSchema } from "../review.schema.js";
import { CategorySchema } from "../category.schema.js";
const ProductModel = mongoose.model('Product', productSchema);
const ReviewModel = mongoose.model('Review', reviewSchema);
const CategoryModel = mongoose.model('Category',CategorySchema)
class ProductRepository {
    constructor() {
        this.collection ="products";
    }

    async add(productData) {
        try{
            productData.categories = productData.category.split(',');
             console.log(productData);
            const newProduct = new ProductModel(productData);
            const savedProduct = await newProduct.save();

            // 2. Update categories.
            await CategoryModel.updateMany(
                {_id: {$in: productData.categories}},
                {$push: {products: new ObjectId(savedProduct._id)}}
            )
            }catch(err){
              console.log(err);
              throw new ApplicationError("Failed to add product",500);
            }
    }
    async getAll() {
        try{
        const db = getDB();
        const collection = db.collection(this.collection);
        const products = await collection.find().toArray();
        console.log(products);
        return products;
        } catch(err){
          console.log(err);
          throw new ApplicationError("Something went wrong with database", 500);
        }
    }
    async getById(id) {
            try{
                const db = getDB();
                const collection = db.collection(this.collection);
                return await collection.findOne({_id: new ObjectId(id)});
            }catch(err){
                console.log(err);
                throw new ApplicationError("Something went wrong with database", 500);
            }
    }



        // async filter(minPrice, categories){
        //     try{
        //         const db = getDB();
        //         const collection = db.collection(this.collection);
        //         let filterExpression={};
        //         if(minPrice){
        //             filterExpression.price = {$gte: parseFloat(minPrice)}
        //         }
        //         // if(maxPrice){
        //         //     filterExpression.price = {...filterExpression.price, $lte: parseFloat(maxPrice)}
        //         // }
        //         categories = JSON.parse(categories.replace(/'/g,'"'));
        //         console.log(categories);
        //         if(categories){
        //             filterExpression={$and:[{category:{$in:categories}},filterExpression]};
        //             //filterExpression.category=category;
        //         }
        //         return await collection.find(filterExpression).project({name:1,price:1,_id:0, rating:{$slice:-1}}).toArray();

        //     }catch(err){
        //         console.log(err);
        //         throw new ApplicationError("Something went wrong with database", 500);
        //     }
        // }

        async filter(minPrice, categories) {
  try {
    const db = getDB();
    const collection = db.collection(this.collection);

    let filterExpression = {};

    // ✅ Handle minPrice
    if (minPrice) {
      filterExpression.price = { $gte: parseFloat(minPrice) };
    }

    // ✅ Handle categories safely
    let parsedCategories = null;
    if (categories) {
      try {
        // Convert string to array safely (handles single/double quotes)
        parsedCategories = JSON.parse(categories.replace(/'/g, '"'));
      } catch (e) {
        console.log("Invalid categories JSON:", categories);
      }
    }

    if (parsedCategories && parsedCategories.length > 0) {
      filterExpression = {
        $and: [
          { category: { $in: parsedCategories } },
          filterExpression,
        ],
      };
    }

    return await collection
      .find(filterExpression)
      .project({
        name: 1,
        price: 1,
        _id: 0,
        rating: { $slice: -1 },
      })
      .toArray();

  } catch (err) {
    console.log(err);
    throw new ApplicationError("Something went wrong with database", 500);
  }
}

    
//          async rate(userID, productID, rating){
//             try{
//                 const db = getDB();
//                 const collection = db.collection(this.collection);
//                 await collection.updateOne({
//                     _id:new ObjectId(productID)
//                 },{
//                     $push: {ratings: {userID:new ObjectId(userID), rating}}
//                 })
    
//             }catch(err){
//                 console.log(err);
//                 throw new ApplicationError("Something went wrong with database", 500);
//             }
//         }

// }

    async rateProduct(userID, productID, rating){
        try{
          const productToUpdate = await ProductModel.findById(productID);
          if(!productToUpdate){
            throw new Error("Product not found")
          }
          const userReview = await ReviewModel.findOne({productId:new ObjectId(productID), userId: new ObjectId(userID)});
          if(userReview){
            //update the review
            userReview.rating = rating;
            await userReview.save();
          }else{
            const newReview = new ReviewModel({
              productId: new ObjectId(productID),
              userId: new ObjectId(userID),
              rating: rating
            });
           newReview.save();
          }
        }catch(err){
            console.log(err);
            throw new ApplicationError("Something went wrong with database", 500);
        }
    }
    async averageProductPricePerCategory(){
        try{
            const db = getDB();
            const collection = db.collection(this.collection)
            .aggregate([
                {
                    $group: {
                        _id: "$category",
                        averagePrice: { $avg: "$price" },
                    }
                }
            ]).toArray();
            return result;
        }catch(err){
            console.log(err);
            throw new ApplicationError("Something went wrong with database", 500);
        }
    }
}
export default ProductRepository;