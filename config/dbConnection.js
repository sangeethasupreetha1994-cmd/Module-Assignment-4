const mongoose = require('mongoose');

const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.COMPASS_URL);
    console.log('Database connected successfully');
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

module.exports = dbConnection;