import axiosInstance from "../axios";
import endpoints from "../endpoints";

// Register a user
export const registerUser = (data) => {
  return axiosInstance.post(endpoints.register, data);
};

// Fetch all customers/users
export const getAllCustomers = () => {
  return axiosInstance.get(endpoints.allCustomersList);
};
///Get a customer
export const getCustomerById = (userId) => {
  return axiosInstance.get(`/api/getCustomer/${userId}`);
};
export const updateCustomerById = (userId,data) => {
  return axiosInstance.put(`/api/updateCustomer/${userId}`,data);
};
///delete a customer
export const deleteCustomer = (userId) => {
  return axiosInstance.delete(`/api/deleteUser/${userId}`);
};


///Add a new product
export const addProduct = (payload) => {
  return axiosInstance.post(`/api/addProduct`, payload); 
};


///Add a new tag
export const addnewTag = (tag) => {
  return axiosInstance.post(`/api/addNewTag`,{tag}); 
};


///Add a new Category
export const addNewCategory = (tag) => {
  return axiosInstance.post(`/api/addNewTag`,{category}); 
};

///Get All Categories
export const getAllCategories = () => {
  return axiosInstance.get('/api/getCategories'); 
};


///Get All Tags
export const getAllTags = () => {
  return axiosInstance.get('/api/getAllTags'); 
};


///Get All Product
export const getAllProducts = () => {
  return axiosInstance.get('/api/getAllProducts'); 
};

///Get A  single  Product
export const getProduct = (productid) => {
  console.log('productid',productid)
  return axiosInstance.get(`/api/getProduct/${productid}`); 
};


///Update a Product
export const updateProduct = (productid,payload) => {
  console.log('productid',productid)
  return axiosInstance.put(`/api/updateProduct/${productid}`,payload); 
};


///delete a Product
export const deleteProduct = (productid) => {
  return axiosInstance.delete(`/api/deleteProduct/${productid}`); 
};
