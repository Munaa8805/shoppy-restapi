import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema({
  name: {
    type: String,
    unique: true,
    trim: true,
    required: [true, "Please add a name"],
    maxlength: [20, "Category can not be more than 20 characters"],
  },
  description: {
    type: String,
    required: [true, "Please add a description"],
    maxlength: [50, "Description can not be more than 50 characters"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Category = mongoose.model("Category", CategorySchema);

export default Category;
