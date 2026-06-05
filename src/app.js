import { getProducts, getSingleProduct } from "../api/productsApi.js";

console.log(await getProducts())

console.log(await getSingleProduct(1))