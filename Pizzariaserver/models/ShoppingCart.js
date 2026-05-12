const mongoose = require('mongoose');

const shoppingCartSchema = new mongoose.Schema({

    pizzaId: String,

    name: String,

    image: String,

    price: Number,

    quantity: Number

});

module.exports = mongoose.model(
    'ShoppingCart',
    shoppingCartSchema
);


/*const mongoose = require('mongoose');

const shoppingCartSchema = new mongoose.Schema({

    pizzaId: {
        type: String,
        required: true
    },

    name: {
        type: String,
        required: true
    },

    image: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    quantity: {
        type: Number,
        default: 1
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('ShoppingCart', shoppingCartSchema);*/