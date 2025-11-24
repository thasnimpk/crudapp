
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  discription: String,
  image: String, 
});

const productModel = mongoose.model("ProductS", productSchema);

export default productModel;
