import userModel from "../models/userModel.js";

const addToCart = async (req, res) => {
    try {
        // Debug incoming request
        console.log('Add to cart request:', {
            userId: req.userId,
            itemId: req.body.itemId
        });

        const user = await userModel.findById(req.userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Ensure cartData exists and is a Map
        if (!user.cartData || typeof user.cartData !== 'object') {
            user.cartData = {};
        }

        // Update quantity
        const currentQty = user.cartData[req.body.itemId] || 0;
        user.cartData[req.body.itemId] = currentQty + 1;

        // Mark cartData as modified (important for Mongoose)
        user.markModified('cartData');
        
        // Save with error handling
        await user.save({ validateBeforeSave: false });

        console.log('Cart successfully updated:', user.cartData);
        
        res.json({
            success: true,
            message: "Added to Cart",
            cartData: user.cartData
        });

    } catch (err) {
        console.error("Database save error:", err);
        res.status(500).json({
            success: false,
            message: "Failed to update cart in database",
            error: err.message
        });
    }
};

// Similar updates for removeFromCart and getCart
const removeFromCart = async (req, res) => {
    try {
        const user = await userModel.findById(req.userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        user.cartData = user.cartData || {};
        
        if (user.cartData[req.body.itemId] > 0) {
            user.cartData[req.body.itemId] -= 1;
            
            if (user.cartData[req.body.itemId] === 0) {
                delete user.cartData[req.body.itemId];
            }
        }

        user.markModified('cartData');
        await user.save({ validateBeforeSave: false });

        res.json({
            success: true,
            message: "Removed From Cart",
            cartData: user.cartData
        });
    } catch (err) {
        console.error("Remove from cart error:", err);
        res.status(500).json({
            success: false,
            message: "Database error"
        });
    }
};

const getCart = async (req, res) => {
    try {
        const user = await userModel.findById(req.userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.json({
            success: true,
            message: "Cart Data",
            cartData: user.cartData || {}
        });
    } catch (err) {
        console.error("Get cart error:", err);
        res.status(500).json({
            success: false,
            message: "Database error"
        });
    }
};

export { addToCart, removeFromCart, getCart };