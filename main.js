const express = require('express');
const app = express();
require('dotenv').config();

const dbConnection = require('./config/dbconnection');

const authenticationRoutes = require('./routes/authenticationRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const userRoutes = require('./routes/userProfileRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

const errorHandler = require("./middleware/errorHandler");

app.use(express.json());

// ROUTES
app.use('/auth', authenticationRoutes);
app.use('/products', productRoutes);
app.use('/orders', orderRoutes);
app.use('/users', userRoutes);
app.use('/analytics', analyticsRoutes);

// ERROR HANDLER MIDDLEWARE
app.use(errorHandler);

dbConnection();

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});