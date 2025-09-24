import express from 'express';
import ProductController from './product.controller.js';
import {upload} from "../../../middleware/fileupload.middleware.js";
import jwtAuth from '../../../middleware/jwt.middleware.js'; 


const router = express.Router();
const productController = new ProductController();

router.post("/rate",
    (req,res,next)=>{
        productController.rateProduct(req,res,next);
    });

router.get(
  '/filter',
  (req, res)=>{
    productController.filterProducts(req, res)
 }
);
router.get(
  '/',
  (req, res)=>{
    productController.getAllProducts(req, res)
 }
);

router.post("/",
     upload.single("imageUrl"),
     (req,res)=>{
         productController.addProduct(req,res);
     });
router.get("/:id",
     (req,res)=>{
         productController.getOneProduct(req,res);
     });

router.get("/averagePrice", 
  (req, res,next)=>{
    productController.averagePrice(req,res);  
  });

export default router;