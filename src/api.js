import axios from 'axios';

export default axios.create({
    baseURL:'https://pms-backend-production-e2a1.up.railway.app/api'
});