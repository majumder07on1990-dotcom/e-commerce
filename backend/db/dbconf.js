const mongoose = require('mongoose');
//const connectBD = require()

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb+srv://majumder07on1990_db_user:DcKqVf0X0WM5kE2J@cluster0.pjbealc.mongodb.net/ecommerce');
    console.log('MongoDB Connected');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

module.exports = connectDB;   