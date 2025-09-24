import ProductModel from "./product.model.js";
import ProductRepository from "./product.repo.js";


const productRepo = new ProductRepository();
export default class ProductController{
  constructor(){
    this.productRepo = new ProductRepository();
  }

    async getAllProducts(req,res){
    try{
    const products = await this.productRepo.getAll();
    res.status(200).send(products);
    } catch(err){
    console.log(err);
    return res.status(200).send("Something went wrong");
   }  
}

    async addProduct(req, res){
    try{
    const { name, price, sizes,categories,desc } = req.body;
    const newProduct = new ProductModel(name,desc, parseFloat(price),
    req?.file?.filename,categories, sizes?.split(',')
    );

    const createdProduct = await this.productRepo.add(newProduct);
    res.status(201).send(createdProduct);
  }catch(err){
    console.log(err);
    return res.status(200).send("Something went wrong");
  }
}


    async rateProduct(req,res,next){
    console.log(req.body);
    try{
      const userID = req.body.userID;
      const productID = req.body.productID;
      const rating = req.body.rating;
      await productRepo.rateProduct(
        userID,
        productID, 
        rating
        );
        return res
          .status(200)
          .send('Rating has been added');
    } catch(err){
      console.log("Passing error to middleware");
      next(err);
    }
    }

    async getOneProduct(req,res){
      try{
        const id = req.params.id;
        const product = await this.productRepo.getById(id);
        if(!product){
          return res.status(404).send({message: "Product not found"});
        }else{
        return res.status(200).send(product);
        }
      }catch(err){
        console.log(err);
        return res.status(500).send("Something went wrong");
      }
    }

    async filterProducts(req,res){
    try{
    const minPrice = req.query.minPrice;
    const maxPrice = req.query.maxPrice;
    const categories = req.query.category;
    const result = await this.productRepo.filter(
      minPrice,
      categories
    );
    res.status(200).send(result);
  } catch (err) {
    console.log(err);
    return res.status(200).send("Something went wrong");
  }
}


async averagePrice(req,res,next){
  try{
    // const category = req.params.category;
     const avgPrice = await this.productRepo.averageProductPricePerCategory(category);
     return res.status(200).send({averagePrice: avgPrice});
  } catch(err){
    console.log(err);
    return res.status(200).send("Something went wrong");
  }
}
}