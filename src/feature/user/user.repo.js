import mongoose from "mongoose";
import { userSchema } from "./user.schema.js";
import { ApplicationError } from "../../error handler/error.js";

const UserModel = mongoose.model("User", userSchema);
export default class UserRepo {
    async signUp(user){
        try {
        const newUser = new UserModel(user);
        await newUser.save();
        return newUser;
    }catch(err){
        console.log(err);
         if(err instanceof mongoose.Error.ValidationError){
                throw err;
            }else{
                console.log(err);
                throw new ApplicationError("Something went wrong with database", 500);
            }
    }
}
    async signIn(email,password){
        try{
            return await UserModel.findOne({email,password});
        }catch(err){
            console.log(err);
            throw new ApplicationError('Database Error',500);
        }
    }


            async findByEmail(email) {
            try{
            // 3. Find the document.
            return await UserModel.findOne({email});
            } catch(err){
              console.log(err);
              throw new ApplicationError("Something went wrong with database", 500);
            }
          }

// async resetPassword(userID, newPassword) {
//     try {
//         let user = await UserModel.findById(userID);
//         if (user) {
//             user.password = newPassword;
//             await user.save();
//             return user;
//         }else{
//             throw new ApplicationError('User not found',404);
//         }
//     } catch (err) {
//         console.log(err);
//         throw new ApplicationError('Failed to reset password',500);
//     }
//   }

async resetPassword(userID, newPassword) {

  try {

    const user = await UserModel.findById(userID);

    if (user) {

      user.password = newPassword;

      await user.save();

      return user;

    } else {

      throw new ApplicationError("User not found", 404);

    }

  } catch (err) {

    console.error(" Repo resetPassword error:", err);

    //  Agar already ApplicationError hai to rethrow kar do

    if (err instanceof ApplicationError) {

      throw err;

    }

    throw new ApplicationError("Failed to reset password", 500);

  }

}
}