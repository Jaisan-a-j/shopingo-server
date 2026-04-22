import { Request, Response } from "express";
import Product from "../models/Product";
import { ProductDocument } from "../types";
import { log } from "node:console";

export const createProduct = async (req: Request, res: Response) => {
  try {
    const body = req.body as ProductDocument;
    const { name, price, description, category, stockCount } = body;
    const product = new Product({
      name,
      price,
      description,
      category,
      stockCount,
    });
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error: any) {
    res.status(400).json({
      message: "Validation Failed",
      error: error.message,
    });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    await product.deleteOne();
    res.json({ message: "Product removed" });
  } else {
    res.status(404).json({ message: "Product not found" });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { name, price, description, category, stockCount } = req.body;
    const product = await Product.findById(req.params.id);
    console.log("product", product);

    if (product) {
      product.name = name || product.name;
      product.price = price || product.price;
      product.description = description || product.description;
      product.category = category || product.category;
      product.stockCount = stockCount || product.stockCount;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error: any) {
    res.status(400).json({ message: "Update failed", error: error.message });
  }
};

export const getProducts = async (req: Request, res: Response) => {
  try {
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;
    const count = await Product.countDocuments();
    const products = await Product.find()
      .limit(pageSize)
      .skip(pageSize * (page - 1));
    res.json({
      products,
      page,
      pages: Math.ceil(count / pageSize),
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const getOneProduct = async (req: Request, res: Response) => {
  try {
    const productId = req.params.id;
    const product = await Product.findById(productId);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error: any) {
    res
      .status(500)
      .json({ message: "Invalid Product ID format", error: error.message });
  }
};
