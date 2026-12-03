import React from 'react'

export default function OrderCard({order, updatedOrder, deleteOrder}) {
  return (
    <div className='p-4 font-semibold rounded-2xl border-2 mb-2'>
        <h1 className='text-2xl mb-2'>Buyurtma egasi:  "{order.customerName}"</h1>
        <p className='mb-2'>Buyurtma manzili:  "{order.address}"</p>
        <p className='mb-2'>Buyurtma narhi:  "{order.price}"</p>
        <p className='mb-2'>Buyurtma holati:  "{order.status}"</p>
        <p className='mb-2'> Buyurtma tolovi:  "{order.isPaid ? "True" : "False"}"</p>
        <div>
            <p className='mb-2'>Yetkazib beruvchi:  "{order.courier?.fullname || "-"}"</p>
            <p className='mb-2'>Yetkazib beruvchi raqami:  "{order.courier?.phone || ""}"</p>
        </div>

        <div>
            <button onClick={() => {updatedOrder(order)}}>Edit</button>

            <button onClick={() => {deleteOrder(order)}}>Delete</button>
        </div>
    </div>
  )
}
