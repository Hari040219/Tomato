import foodModel from "../models/foodModel.js";
import fs from "fs";

const addFood = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: "No image file uploaded" });
        }

        const image_filename = req.file.filename;

        const food = new foodModel({
            name: req.body.name,
            description: req.body.description, // fixed typo
            price: req.body.price,
            category: req.body.category,
            image: image_filename
        });

        await food.save();
        res.json({ success: true, message: "Food Added" });
    } catch (error) {
        console.error(error);
        res.json({ success: false, message: "Error" });
    }
};

const listFood = async(req,res)=>{
        try{
            const food = await foodModel.find({});
            res.json({success:true,data:food})
        }
        catch(err){
            console.log(err);
            res.json({success:false,message:"Error"})
             console.error("ListFood error:", err.message);
            res.status(500).json({ success: false, message: err.message });

        }
}


const removeFood = async (req,res) => {
     try{
        const food = await foodModel.findById(req.body.id);
        fs.unlink(`uploads/${food.image}`, () =>{})
        await foodModel.findByIdAndDelete(req.body.id);
        res.json({success:true,message:"Food Removed"})
     }
     catch(err){
            console.log(err);
            res.json({success:false,message:"Error"})
     }
}

export {addFood,listFood , removeFood}