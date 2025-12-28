import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API = axios.create({
  baseURL: "http://192.168.31.53:5000", // change this
  timeout: 10000,
});

API.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getOrderById = (orderId: string) => {
  return API.post("/deliveryPartner/order", {
    orderid: orderId, // ✅ FIXED
  });
};

export const getDriversAPI = () =>
  API.get("/deliveryPartner");

export const getDeliveryDetails = (orderId: string) => {
  return API.get(`/deliveryPartner/order/${orderId}`);
};
