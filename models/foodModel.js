import mongoose from "mongoose";

const schema = new mongoose.Schema({
    name:{type:String,reqired:true},
    description:{type:String,required:true},
    price:{type:Number,required:true},
    image:{type:String,required:true},
    category:{type:String,required:true},
})

const foodModel = mongoose.models.food|| mongoose.model("food",schema);
export default foodModel;