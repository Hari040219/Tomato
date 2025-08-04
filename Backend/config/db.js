import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect('mongodb+srv://hari:hari19@cluster0.ywa6zx2.mongodb.net/RationRush?retryWrites=true&w=majority');
    console.log(" MongoDB connected successfully to RationRush DB");
  } catch (error) {
    console.error(" MongoDB connection failed:", error.message);
    process.exit(1);
  }
};
 
