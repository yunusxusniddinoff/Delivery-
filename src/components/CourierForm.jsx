import React from 'react'

export default function CourierForm({
    fullname, setFullname, email, setEmail, phone, setPhone, vehicle, setVehicle, editingID, setEditingID, deletingID, setDeletingID, courierSubmit
}) {
  return (
    <div>
        <form className='flex flex-col p-3 gap-3' onSubmit={courierSubmit}>
            <input type="text"
            placeholder='Kuryer nomi'
            value={fullname}
            onChange={(e) => {setFullname(e.target.value)}}
            className='border-2 p-2 rounded-lg font-bold' />

            <input type="email"
            placeholder='Kuryer pochta manzili'
            value={email}
            onChange={(e) => {setEmail(e.target.value)}}
            className='border-2 p-2 rounded-lg font-bold' />

            <input type="number"
            placeholder='Kuryer telefon raqami'
            value={phone}
            onChange={(e) => {setPhone(e.target.value)}}
            className='border-2 p-2 rounded-lg font-bold' />

            <input type="text"
            placeholder='Kuryer ulovi'
            value={vehicle}
            onChange={(e) => {setVehicle(e.target.value)}}
            className='border-2 p-2 rounded-lg font-bold' />

            <button className='rounded-lg bg-blue-500 px-4 py-2 text-white self-center text-[16px] font-bold'>{editingID ? "Edit courier" : deletingID ? "Delete courier" : "Add courier"}</button>

        </form>
    </div>
  )
}
