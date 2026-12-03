import axios from "axios";

const ORDER_API = `${import.meta.env.VITE_API}/api/order`

export const getOrders = () => {
    return axios.get(ORDER_API)
}

export const createOrder = (order) => {
    return axios.post(ORDER_API, order)
}

export const editOrder = (id, order) => {
    return axios.put(`${ORDER_API}/${id}`, order)
}

export const removeOrder = (id) => {
    return axios.delete(`${ORDER_API}/${id}`)
}