import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    cartData: {
        type: Map,
        of: Number,
        default: new Map()  // Changed from Object to Map
    }
}, { minimize: false });  // Important for storing empty maps

// Middleware to ensure cartData is always a Map
userSchema.pre('save', function(next) {
    if (!(this.cartData instanceof Map)) {
        this.cartData = new Map(Object.entries(this.cartData || {}));
    }
    next();
});

const userModel = mongoose.models.user || mongoose.model("user", userSchema);
export default userModel;