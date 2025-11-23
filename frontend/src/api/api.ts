import axios from "axios";
import { USE_LOCAL_JSON } from "@env";
import categoriesJson from "./categories.json";
import subcategoriesJson from "./subcategories.json";
import addonsJson from "./addons.json";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

const useLocal = USE_LOCAL_JSON === "true";

const wrap = (data: any) => ({ data });


export const getCategories = async () => {
  if (useLocal) return wrap(categoriesJson);
  return api.get("/category");
};


export const getSubcategories = async (categoryId: number) => {
  if (useLocal)
    return wrap(subcategoriesJson.filter(s => s.categoryId === categoryId));
  return api.get(`/subcategory?categoryId=${categoryId}`);
};


export const getAddons = async (subcategoryId: number) => {
  if (useLocal)
    return wrap(addonsJson.filter(a => a.subcategoryId === subcategoryId));
  return api.get(`/addon?subcategoryId=${subcategoryId}`);
};

export default api;
