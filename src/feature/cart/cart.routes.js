import express from 'express';
import { CartItemsController } from './cart.controller.js';


const cartRouter = express.Router();
const cartController = new CartItemsController();

cartRouter.delete('/:id',(req,res,next)=>{ 
    cartController.delete(req,res,next)});
cartRouter.post('/', (req,res,next)=> {
    cartController.add(req,res,next)});
cartRouter.get('/', (req,res,next)=> {
    cartController.getAllItems(req,res,next)});
export default cartRouter;
