import axios from "axios";

const BASE_URL = "http://localhost:8080/api";

export function getCities() {
  return axios.get(`${BASE_URL}/places`);
}

export function getPlacesByCity(city) {
  return axios.get(`${BASE_URL}/places/${city}`);
}
