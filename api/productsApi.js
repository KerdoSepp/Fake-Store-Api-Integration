import { BASE_URL } from "./index.js";

export const getProducts = async () => {
  try{
  const response = await fetch(`${BASE_URL}/products`);
    if (!response.ok){
      throw Error("Api paring ebaonnestus")
    }

  return await response.json();


  } catch (exeption) {
    console.log(exeption)
  }
};



export const getProduct = async (productId) => {
  try{
  const response = await fetch(`${BASE_URL}/products/${productId}`);
    if (!response.ok){
      throw Error("Api paring ebaonnestus")
    }

  return await response.json();


  } catch (exeption) {
    console.log(exeption)
  }
};


export const deleteProduct = async (productId) => {
  try{
  const response = await fetch(`${BASE_URL}/products/${productId}`, {
  method: 'DELETE'
});
    if (!response.ok){
      throw Error("Api paring ebaonnestus")
    }

  return await response.status;


  } catch (exeption) {
    console.log(exeption)
  }
};


export const createProduct = async (productData) => {
  try{
  const response = await fetch(`${BASE_URL}/products`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(productData)
});
    if (!response.ok){
      throw Error("Api paring ebaonnestus")
    }

  return await response.json();


  } catch (exeption) {
    console.log(exeption)
  }
};



export const updateProduct = async (productId, productData) => {
  try{
  const response = await fetch(`${BASE_URL}/products/${productId}`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(productData)
});
    if (!response.ok){
      throw Error("Api paring ebaonnestus")
    }

  return await response.json();


  } catch (exeption) {
    console.log(exeption)
  }
};