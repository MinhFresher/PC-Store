import axios from "axios";

const API_URL = "http://localhost:5000/api";

//cpu
export const fetchCPUs = async () => {
    try {
      const response = await axios.get(`${API_URL}/products/cpu`);
      return response.data;
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    }
};
export const fetchCPU = async () => {
    try {
      const response = await axios.get(`${API_URL}/products/cpu10`);
      return response.data;
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    }
};

//ram
export const fetchRams = async () => {
    try {
      const response = await axios.get(`${API_URL}/products/ram`);
      return response.data;
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    }
};
export const fetchRam = async () => {
    try {
      const response = await axios.get(`${API_URL}/products/ram10`);
      return response.data;
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    }
};

//pc
export const fetchPCs = async () => {
  try {
    const response = await axios.get(`${API_URL}/products/pc`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};
export const fetchPC = async () => {
  try {
    const response = await axios.get(`${API_URL}/products/pc10`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

//laptop
export const fetchLaptops = async () => {
  try {
    const response = await axios.get(`${API_URL}/products/laptop`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};
export const fetchLaptop= async () => {
  try {
    const response = await axios.get(`${API_URL}/products/laptop10`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

//mainboard
export const fetchMainboards = async () => {
  try {
    const response = await axios.get(`${API_URL}/products/mainboard`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};
export const fetchMainboard= async () => {
  try {
    const response = await axios.get(`${API_URL}/products/mainboard10`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

//VGA
export const fetchVGAs = async () => {
  try {
    const response = await axios.get(`${API_URL}/products/vga`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};
export const fetchVGA= async () => {
  try {
    const response = await axios.get(`${API_URL}/products/vga10`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

//Screen
export const fetchScreens = async () => {
  try {
    const response = await axios.get(`${API_URL}/products/screen`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};
export const fetchScreen= async () => {
  try {
    const response = await axios.get(`${API_URL}/products/screen10`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

//Radiator
export const fetchCoolers = async () => {
  try {
    const response = await axios.get(`${API_URL}/products/radiator`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};
export const fetchCooler = async () => {
  try {
    const response = await axios.get(`${API_URL}/products/radiator10`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

//Gear
export const fetchGears = async () => {
  try {
    const response = await axios.get(`${API_URL}/products/gear`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};
export const fetchGear= async () => {
  try {
    const response = await axios.get(`${API_URL}/products/gear10`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

//Detail
export const fetchDetail = async () => {
  try {
    const response = await axios.get(`${API_URL}/products/productDetail`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};


//Order
export async function createOrder(orderData) {
  try {
    const response = await axios.post(`${API_URL}/orders/create`, orderData);
    return response.data; // 
  } catch (error) {
    console.error("❌ Error placing order:", error.response?.data || error.message);
    throw error; 
  }
}

export const getOrderHistory = async (userId) => {
  try {
      const response = await axios.get(`${API_URL}/orders/history/${userId}`);
      return response.data;
  } catch (error) {
      console.error('❌ Error fetching order history:', error);
      throw error;
  }
};

export async function getOrderDetails(orderId) {
  try {
    const response = await axios.get(`${API_URL}/orders/details/${orderId}`);
    return response.data;
  } catch (error) {
    console.error("❌ Error fetching order details:", error.response?.data || error.message);
    throw error;
  }
}


////////ADMIN///////////

//*Product*//
export const getAllProducts = async () => {
  const response = await axios.get(`${API_URL}/adproduct`);
  return response.data;
};
export const createProduct = async (productData) => {
  const response = await axios.post(`${API_URL}/adproduct/create`, productData);
  return response.data;
};
export const updateProduct = async (id, productData) => {
  const response = await axios.put(`${API_URL}/adproduct/update/${id}`, productData);
  return response.data;
};
export const deleteProduct = async (id) => {
  const response = await axios.delete(`${API_URL}/adproduct/delete/${id}`);
  return response.data;
};

//*Categories*//
export const getAllCategories = async () => {
  const response = await axios.get(`${API_URL}/adcategories`);
  return response.data;
};
export const createCategorie = async (categoriesData) => {
  const response = await axios.post(`${API_URL}/adcategories/create`, categoriesData);
  return response.data;
};
export const updateCategorie = async (id, categoriesData) => {
  const response = await axios.put(`${API_URL}/adcategories/update/${id}`, categoriesData);
  return response.data;
};
export const deleteCategorie = async (id) => {
  const response = await axios.delete(`${API_URL}/adcategories/delete/${id}`);
  return response.data;
};

//*Users*//
export const getAllUsers = async () => {
  const response = await axios.get(`${API_URL}/adusers`);
  return response.data;
};
export const createUser = async (userData) => {
  const response = await axios.post(`${API_URL}/adusers/create`, userData);
  return response.data;
};
export const updateUser = async (id, userData) => {
  const response = await axios.put(`${API_URL}/adusers/update/${id}`, userData);
  return response.data;
};
export const deleteUser = async (id) => {
  const response = await axios.delete(`${API_URL}/adusers/delete/${id}`);
  return response.data;
};

//*Orders*//
export const getAllOrders = async () => {
  const response = await axios.get(`${API_URL}/adorders`);
  return response.data;
};
export const createAdOrder = async (orderData) => {
  const response = await axios.post(`${API_URL}/adorders/create`, orderData);
  return response.data;
};
export const updateOrder = async (id, orderData) => {
  const response = await axios.put(`${API_URL}/adorders/update/${id}`, orderData);
  return response.data;
};
export const deleteOrder = async (id) => {
  const response = await axios.delete(`${API_URL}/adorders/delete/${id}`);
  return response.data;
};
