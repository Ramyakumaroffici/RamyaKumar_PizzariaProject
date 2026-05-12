const express = require('express');

const cors = require('cors');

const connectDB = require('./config/db');


const app = express();


// DATABASE CONNECTION

connectDB();


// MIDDLEWARE

app.use(cors());

app.use(express.json());


// ROUTES

app.use('/api/pizzas', require('./routes/pizzaRoutes'));

app.use('/api/ingredients', require('./routes/ingredientRoutes'));

app.use('/api/cart', require('./routes/cartRoutes'));


// SERVER

const PORT = 5000;

app.listen(PORT, () => {

    console.log(`Server Running On Port ${PORT}`);

});