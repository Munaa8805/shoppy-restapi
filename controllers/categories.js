import Category from "../models/Category.js";
import ErrorResponse from "../utils/errorResponse.js";

export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find();
    res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    next(new ErrorResponse(`The category problem`, 400));
  }
};

export const getCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Problem",
      });
    }
    res.status(200).json({
      success: true,
      data: category,
    });
  } catch (error) {
    next(new ErrorResponse(`The category problem`, 400));
  }
};
export const createCategory = async (req, res, next) => {
  const { name, description } = req.body;
  if (!name || !description) {
    return next(new ErrorResponse(`The category problem`, 400));
  }
  try {
    const category = await Category.create(req.body);
    res.status(201).json({
      success: true,
      data: category,
    });
  } catch (err) {
    next(new ErrorResponse(`The category problem`, 400));
  }
};
export const updateCategory = async (req, res, next) => {
  try {
    let category = await Category.findById(req.params.id);
    if (!category) {
      return next(
        new ErrorResponse(`Category not found with id of ${req.params.id}`, 404)
      );
    }

    category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, data: category });
  } catch (error) {
    next(
      new ErrorResponse(`Category not found with id of ${error.message}`, 404)
    );
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return next(
        new ErrorResponse(`Category not found with id of ${req.params.id}`, 404)
      );
    }
    await Category.findByIdAndDelete(req.params.id);
    res.status(200).json({
      success: true,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
