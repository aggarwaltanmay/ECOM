import UserModel from './user.model.js';
import jwt from 'jsonwebtoken';
import UserRepository from './user.repo.js';
import bcrypt from 'bcrypt';

export default class UserController {
  constructor() {
    this.userRepo = new UserRepository();
  }
  async signUp(req, res,next) {
    const {
      name,
      email,
      password,
      type,
    } = req.body;
    try{
    //const hashedPassword = await bcrypt.hash(password, 12);
    const user = new UserModel(
      name,
      email,
      hashedPassword,
      type
    );
    await this.userRepo.signUp(user);
    res.status(201).send(user);
  } catch(err){
    next(err);
  }
}

  async signIn(req, res,next) {
    try{
    const user = await this.userRepo.findByEmail(req.body.email);
    if(!user){
       return res
       .status(400)
       .send('User not found');
    }else{
      const result = await bcrypt.compare(req.body.password, user.password);
          if (result) {
      // const token = jwt.sign(
      //   {
      //     userID: result.id,
      //     email: result.email,
      //   },
      //   process.env.JWT_SECRET,
      //   {
      //     expiresIn: '1h',
      //   }
      // );
      const token = jwt.sign(

  { userID: user._id.toString() },  //  string banana important hai

  process.env.JWT_SECRET,

  { expiresIn: "1h" }

);
return res.status(200).send(token);
        } else {
          return res
        .status(400)
        .send('Incorrect Credentials');
        }
      }
  } catch(err){
      console.log(err);
      return res.status(200).send("Something went wrong");
    }
  }

  async resetPassword(req, res,next) 
  {
    const {newPassword } = req.body;
    const userID = req.user.userID;
    const hashedNewPassword = await bcrypt.hash(newPassword, 12);
    try{
      await this.userRepo.resetPassword(userID, hashedNewPassword);
      return res.status(200).send("Password reset successful");
    }catch(err){
      console.log(err);
      return res.status(500).send("Something went wrong");
    }
  }

// async resetPassword(req, res, next) {
//   const { newPassword } = req.body;
//   const userID = req.userID;

//   if (!userID) {
//     return res.status(400).send("User ID missing from token");
//   }

//   console.log("🔑 Reset password for userID:", userID);

//   try {
//     const hashedNewPassword = await bcrypt.hash(newPassword, 12);
//     const result = await this.userRepo.resetPassword(userID, hashedNewPassword);

//     if (!result) {
//       return res.status(404).send("User not found");
//     }

//     return res.status(200).send("Password reset successful");
//   } catch (err) {
//     console.error("❌ Reset password error:", err);
//     return res.status(500).send("Something went wrong");
//   }
// }
}
