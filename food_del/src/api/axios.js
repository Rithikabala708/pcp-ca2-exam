import axios from'axios';
const api=axios.create({
    baseUrl:"https://t4e-testserver.onrender.com/api",
});
export default api;