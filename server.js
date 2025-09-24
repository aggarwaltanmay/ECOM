import './env.js';
import express from 'express';
import swagger from 'swagger-ui-express';
import dotenv from 'dotenv';

import orderRouter from './src/feature/order/order.routes.js';
import ProductRouter from './src/feature/product/controllers/product.routes.js';
import UserRouter from './src/feature/user/user.roots.js';  
import likeRouter from './src/like/like.routes.js';
import jwtAuth from './src/middleware/jwt.middleware.js';
import cartRouter from './src/feature/cart/cart.routes.js';
import apiDocs from "./swagger.json" assert { type: "json" };
import loggerMiddleware from './src/middleware/logger.middleware.js';
import { ApplicationError } from './src/error handler/error.js';
import {connectToMongoDB} from './src/config/mongodb.js';
import { ConnectUsingMongoose } from './src/config/mongooseconfig.js';
import mongoose from 'mongoose';

const server = express();
server.use(express.json());
dotenv.config();

server.use("/api-docs",swagger.serve,swagger.setup(apiDocs));
server.use(loggerMiddleware);
server.use("/api/orders", jwtAuth,orderRouter);
server.use("/api/products",ProductRouter);
server.use("/api/users", UserRouter);
server.use("/api/cart",cartRouter);
server.use("/api/likes",jwtAuth,likeRouter)
// server.use((req, res) => {
//   res.status(404).send("Route not found");
// });
server.get('/', (req, res) => {
  res.send('Welcome to ecom API');
});

// server.use((err, req, res, next)=>{
//   console.log(err);
//   if (err instanceof ApplicationError){
//     res.status(err.code).send(err.message);
//   }
server.use((err, req, res, next) => {
  console.log(err);
  if(err instanceof mongoose.Error.ValidationError){
    return res.status(400).send(err.message);
  }
  if (err instanceof ApplicationError) {
    return res.status(err.code).send(err.message);
  }

  // server errors.
  res
    .status(500)
    .send(
      'Something went wrong, please try later'
    );
});
server.listen(5000, () => {
  console.log('Server is running on port 5000');
  ConnectUsingMongoose();
});