import axios from 'axios'

const http = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 8000,
})

// (Opcional) interceptores mínimos
http.interceptors.response.use(
  (res) => res,
  (err) => Promise.reject(err)
)

export default http
