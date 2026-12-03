import React from 'react'

export default function CourierCard({courier, updateCourier, deleteCourier}) {
  return (
    <div className='p-4 font-semibold rounded-2xl border-2 mb-2'>
        <h1 className='text-2xl mb-2'>Yetkazib beruvchi:  "{courier.fullname}"</h1>
        <p className='mb-2'>Yetkazib beruvchi emaili:  "{courier.email}"</p>
        <p className='mb-2'>Yetkazib beruvchi raqami:  "{courier.phone}"</p>
        <p className='mb-2'>Yetkazib beruvchi ulovi:  "{courier.vehicle}"</p>

        <div>
          <button onClick={() => updateCourier(courier)}>Edit</button>

          <button onClick={() => deleteCourier(courier)}>Delete</button>
        </div>
    </div>
  )
}
