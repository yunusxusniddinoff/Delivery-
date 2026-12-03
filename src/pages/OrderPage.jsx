import React, { useEffect, useState } from 'react'
import { createOrder, editOrder, getOrders, removeOrder } from '../API/OrderAxios'
import OrderCard from '../components/OrderCard'
import OrderForm from '../components/OrderForm'

export default function OrderPage() {

    const [orders, setOrders] = useState([])

    const [customerName, setCustomerName] = useState("")

    const [address , setAddress] = useState("")

    const [price , setPrice] = useState("")

    const [isPaid , setIsPaid] = useState("")

    const [status, setStatus] = useState("")

    const [courier , setCourier] = useState("")

    const [editingID, setEditingID] = useState(null)
    
    const [deletingID, setDeletingID] = useState(null)

    async function fetchOrders() {
        try {
            const response = await getOrders()

            setOrders(response.data)

        } catch (error) {
            console.log(error.message)
        }
    }

    async function orderSubmit(e) {
        e.preventDefault()

        const newOrders = {customerName, address, price, isPaid, status, courier}

        try {
            if(editingID) {
                const response = await editOrder(editingID, newOrders)
                
                const updatedOrder = orders.map((order) => order._id === editingID ? response.data : order)
                
                setOrders(updatedOrder)

                await fetchOrders()

                setEditingID(null)

            } else if(deletingID) {

                const response = await removeOrder(deletingID)
                
                const filteredOrders = orders.filter((order) => order._id !== deletingID)
                
                setOrders(filteredOrders)
                
                setDeletingID(null)

            } else {

                const response = await createOrder(newOrders)
                
                setOrders([...orders, response.data])

            }

            setCustomerName("")

            setAddress("")

            setPrice("")

            setIsPaid("")

            setStatus("")

            setCourier("")

        } catch (error) {
            console.log(error.message)
        }
    }

    function updatedOrder(order) {
        setEditingID(order._id)

        setDeletingID(null)

        setCustomerName(order.customerName)

        setAddress(order.address)

        setPrice(order.price)

        setIsPaid(order.isPaid)

        setStatus(order.status)

        setCourier(order.courier?._id || order.courier || "")
    }

    function deleteOrder(order) {
        setDeletingID(order._id)

        setEditingID(null)

        setCustomerName(order.customerName)

        setAddress(order.address)

        setPrice(order.price)

        setIsPaid(order.isPaid)

        setStatus(order.status)

        setCourier(order.courier?._id || order.courier || "")
    }


    useEffect(() => {
        fetchOrders()
    }, [])

  return (
    <div>

        <OrderForm
            customerName={customerName}
            setCustomerName={setCustomerName}
            address={address}
            setAddress={setAddress}
            price={price}
            setPrice={setPrice}
            isPaid={isPaid}
            setIsPaid={setIsPaid}
            status={status}
            setStatus={setStatus}
            courier={courier}
            setCourier={setCourier}
            editingID={editingID}
            setEditingID={setEditingID}
            deletingID={deletingID}
            setDeletingID={setDeletingID}
            orderSubmit={orderSubmit}
        />

        <div>{orders.map((order) => (
            <OrderCard
                key={order._id}
                order={order}
                updatedOrder={updatedOrder}
                deleteOrder={deleteOrder}
            />
        ))}</div>
    </div>
  )
}
