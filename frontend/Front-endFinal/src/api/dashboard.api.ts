import type { APIresponseCards, APIresponseGrafics } from "@/types/dashboard";
const API_URL = "http://localhost:8000/api/dashboard";

export const getCardsParams = async (): Promise<APIresponseCards | null> => {
  try {
    const response = await fetch(`${API_URL}/cards`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error :", error.message);
    return null;
  }
};

export const getGraficParams = async (): Promise<APIresponseGrafics | null> => {
  try {
    const response = await fetch(`${API_URL}/grafic`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error:", error.message);
    return null;
  }
};
