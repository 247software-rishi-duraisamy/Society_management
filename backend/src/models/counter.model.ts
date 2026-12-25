import { model, Schema } from "mongoose";

const counterSchema = new Schema({
  _id: { type: String, required: true },
  value: { type: Number, required: true, default: 0 },
});

export const Counter = model("Counter", counterSchema);
