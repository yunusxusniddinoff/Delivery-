import React from 'react'

export default function OrderForm({
    customerName, 
    setCustomerName,
    address,
    setAddress,
    price,
    setPrice,
    isPaid,
    setIsPaid,
    status,
    setStatus,
    courier,
    setCourier,
    editingID,
    setEditingID,
    deletingID,
    setDeletingID,
    orderSubmit
}) {
  return (
    <div>
        <form className='flex flex-col p-3 gap-3' onSubmit={orderSubmit}>
            <input type="text"
            placeholder='Buyurtma egasi'
            value={customerName}
            onChange={(e) => {setCustomerName(e.target.value)}}
            className='border-2 p-2 rounded-lg font-bold'/>

             <input type="text"
            placeholder='Buyurtma manzili'
            value={address}
            onChange={(e) => {setAddress(e.target.value)}}
            className='border-2 p-2 rounded-lg font-bold'/>

             <input type="number"
            placeholder='Buyurtma narhi'
            value={price}
            onChange={(e) => {setPrice(e.target.value)}}
            className='border-2 p-2 rounded-lg font-bold'/>

            <input type="text"
            placeholder='Buyurtma holati'
            value={status}
            onChange={(e) => {setStatus(e.target.value)}}
            className='border-2 p-2 rounded-lg font-bold'/>

             <input type="text"
            placeholder='Buyurtma tolovi'
            value={isPaid}
            onChange={(e) => {setIsPaid(e.target.value)}}
            className='border-2 p-2 rounded-lg font-bold'/>

             <input type="text"
            placeholder='Buyurtma yetkazib beruvchi'
            value={courier}
            onChange={(e) => {setCourier(e.target.value)}}
            className='border-2 p-2 rounded-lg font-bold'/>

            <button className='rounded-lg bg-blue-500 px-4 py-2 text-white self-center text-[16px] font-bold'>{editingID ? "Edit order" : deletingID ? "Delete order" : "Add order"}</button>
        </form>
    </div>
  )
}
