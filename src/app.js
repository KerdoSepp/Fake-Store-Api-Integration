import { getProducts, getProduct, deleteProduct, createProduct, updateProduct } from "../api/productsApi.js";

console.log(await getProducts())

console.log(await getProduct(1))

console.log(await deleteProduct(1))

const product = {
    "title": "string",
    "price": 0.1,
    "description": "string",
    "category": "string",
    "image": "http://example.com"};
console.log(await createProduct(product))



const newProduct = {
    "title": "string",
    "price": 0.1,
    "description": "string",
    "category": "string",
    "image": "http://example.com"};
console.log(await updateProduct(1, newProduct))