const Cart = require('../models/ShoppingCart');


// FETCH CART ITEMS

const getCartItems = async (req, res) => {

    try {

        const items = await Cart.find();

        res.json(items);

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// ADD TO CART

const addToCart = async (req, res) => {

    try {

        const cartItem = new Cart(req.body);

        const savedItem = await cartItem.save();

        res.status(201).json(savedItem);

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// UPDATE CART QUANTITY

const updateCartItem = async (req, res) => {

    try {

        const item = await Cart.findById(req.params.id);

        if (item) {

            item.quantity = req.body.quantity;

            const updatedItem = await item.save();

            res.json(updatedItem);

        }

        else {

            res.status(404).json({
                message: 'Item Not Found'
            });

        }

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// DELETE CART ITEM

const deleteCartItem = async (req, res) => {

    try {

        const item = await Cart.findById(req.params.id);

        if (item) {

            await item.deleteOne();

            res.json({
                message: 'Item Removed'
            });

        }

        else {

            res.status(404).json({
                message: 'Item Not Found'
            });

        }

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


module.exports = {

    getCartItems,
    addToCart,
    updateCartItem,
    deleteCartItem

};