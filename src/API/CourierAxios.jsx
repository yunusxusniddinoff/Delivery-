import axios from "axios";

const COURIER_API = `${import.meta.env.VITE_API}/api/courier`

export const getCouriers = () => {
    return axios.get(COURIER_API)
}

export const createCourier = (courier) => {
    return axios.post(COURIER_API, courier)
}

export const editCourier = (id, courier) => {
    return axios.put(`${COURIER_API}/${id}`, courier)
}

export const removeCourier = (id) => {
    return axios.delete(`${COURIER_API}/${id}`)
}