import mongoose from "mongoose";

export const productSchema = new mongoose.Schema({
    name:String,
    description:String,
    price:Number,
    category:{type:String, enum: ['Electronics', 'Clothing', 'Food']},
    inStock:Number,
    reviews:[{type: mongoose.Schema.Types.ObjectId, ref: 'Review'}]
});
