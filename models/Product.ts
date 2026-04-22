import mongoose, { Schema, Document } from "mongoose";
import { ProductDocument } from "../types";

const ProductSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    stockCount: { type: Number, required: true, default: 0 },
    // imageUrl: { type: String, required: true },
  },
  { timestamps: true },
);

export default mongoose.model<ProductDocument>("Product", ProductSchema);
