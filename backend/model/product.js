const mongoose = require('mongoose');

// 1. Define the Schema Structure
const productSchema = new mongoose.Schema({
  product_name: {
    type: String,
    required: [true]
   
  },
    product_description: {
    type: String
  },
  product_qty: {
    type: Number,
    default:0
  },
    image: {
    type:String,
    default:0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true                          // Automatically injects createdAt and updatedAt fields
});

// 2. Compile the Schema into a Model
// Mongoose maps 'User' to a lowercased, pluralized collection named 'users'
const Product = mongoose.model('Product', productSchema);

module.exports =  Product;
