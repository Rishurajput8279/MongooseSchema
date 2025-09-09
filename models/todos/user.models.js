import mongoose from 'mongoose'

const userSchema=new mongoose.Schema(
  {
    // username: String,
    // email: String,
    // isActivate: Boolean

    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    }, // mongooseSuperPower

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,

    },
    
    password: {
      type: String,
      // required: [true, "password is required"]
      required: true,
    }
  },
  {
    timestamps : true
  }
);

export const User = mongoose.model("User",userSchema);


// users (Save in DataBase)

