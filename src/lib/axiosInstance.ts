import axios from "axios";

export const BASE_URL = "https://frontend-test-be.stage.thinkeasy.cz";

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    // withCredentials: true,
});

export default axiosInstance;
