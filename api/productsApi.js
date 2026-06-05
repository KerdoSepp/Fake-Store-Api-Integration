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



export const getSingleProduct = async (productId) => {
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