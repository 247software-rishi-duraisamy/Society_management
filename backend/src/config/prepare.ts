import { Category } from "../models/category.model.js";
import { Complaint } from "../models/complaint.model.js";
import {
  DEFAULT_CATEGORIES,
  findOrAddCategory,
} from "../services/category.service.js";

/** Creates the unique indexes and the default categories. It is safe to repeat. */
export async function prepareDatabase(): Promise<void> {
  await Promise.all([Category.createIndexes(), Complaint.createIndexes()]);
  await Promise.all(DEFAULT_CATEGORIES.map(findOrAddCategory));
}
