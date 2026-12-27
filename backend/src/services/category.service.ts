import { Category } from "../models/category.model.js";

export const DEFAULT_CATEGORIES = [
  "Plumbing",
  "Electrical",
  "Lift",
  "Security",
  "Cleaning",
  "Parking",
  "Other",
] as const;

/** Returns the stored name of a category. Adds the category if it is new. */
export async function findOrAddCategory(input: string): Promise<string> {
  const text = input.trim().replace(/\s+/g, " ");
  const name = text.charAt(0).toUpperCase() + text.slice(1);
  const key = name.toLowerCase();

  const category = await Category.findOneAndUpdate(
    { key },
    { $setOnInsert: { name } },
    { upsert: true, returnDocument: "after" },
  ).orFail();
  return category.name;
}

export async function listCategories(): Promise<string[]> {
  const categories = await Category.find().sort({ key: 1 }).lean();
  return categories.map((category) => category.name);
}
