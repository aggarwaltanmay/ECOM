import UserModel from "../../user/user.model.js";
import { ApplicationError } from "../../../error handler/error.js";
export default class ProductModel{
  constructor(
    name,
    desc,
    price,
    imageUrl,
    category,
    sizes,
    id
  ) {
    this._id = id;
    this.name = name;
    this.desc = desc;
    this.imageUrl = imageUrl;
    this.category = category;
    this.price = price;
    this.sizes = sizes;
  }
  static add(product) {
    product.id = products.length + 1;
    products.push(product);
    return product;
  }

  static get(id) {
    const product = products.find(
      (i) => i.id == id
    );
    return product;
  }

  static getAll() {
    return products;
  }

    static rateProduct(userid, productid, rating){
        const user = UserModel.GetAll().find(u=>u.id==userid);
        if(!user){
            throw new ApplicationError("User not found", 404); 
        }
        const product = products.find(p=>p.id==productid);
        if(!product){
            throw new ApplicationError("Product not found", 400);
        }
        if(!product.ratings){
            product.ratings = [];
            product.ratings.push({userid:userid, rating});
        }else{
            const existingRatingIndex = product.ratings.findIndex(r=>r.userid==userid);
            if(existingRatingIndex >= 0){
                product.ratings[existingRatingIndex]={userid:userid, rating:rating};
            }else{
                product.ratings.push({userid:userid, rating:rating});
            }
        }
    }
}

var products = [
    new ProductModel(
      1,
      'Product 1',
      'Description for Product 1',
      19.99,
      'https://m.media-amazon.com/images/I/51-nXsSRfZL._SX328_BO1,204,203,200_.jpg',
      'Category1'
    ),
    new ProductModel(
      2,
      'Product 2',
      'Description for Product 2',
      29.99,
      'https://m.media-amazon.com/images/I/51xwGSNX-EL._SX356_BO1,204,203,200_.jpg',
      'Category2',
      ['M', 'XL']
    ),
    new ProductModel(
      3,
      'Product 3',
      'Description for Product 3',
      39.99,
      'https://m.media-amazon.com/images/I/31PBdo581fL._SX317_BO1,204,203,200_.jpg',
      'Category3',
      ['M', 'XL','S']
    )];