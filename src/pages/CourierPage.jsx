import React, { useEffect, useState } from 'react'
import { createCourier, editCourier, getCouriers, removeCourier } from '../API/CourierAxios'
import CourierCard from '../components/CourierCard'
import CourierForm from '../components/CourierForm'

export default function CourierPage() {

    const [couriers, setCouriers] = useState([])

    const [fullname, setFullname] = useState("")

    const [email, setEmail] = useState("")

    const [phone, setPhone] = useState("")

    const [vehicle, setVehicle] = useState("")

    const [editingID, setEditingID] = useState(null)

    const [deletingID, setDeletingID] = useState(null)


    async function fetchCouriers() {
      try {
        const response = await getCouriers()

        setCouriers(response.data)

      } catch (error) {
        console.log(error.message)
      }
    }

    async function courierSubmit(e) {
      e.preventDefault()

      const newCourier = {fullname, email, phone, vehicle}

      try {
        if(editingID) {
          const response = await editCourier(editingID, newCourier)

          const updatedCourier = couriers.map((courier) => courier._id === editingID ? response.data : courier)

          setCouriers(updatedCourier)

          setEditingID(null)

        } else if(deletingID) {
          const response = await removeCourier(deletingID)

          const filteredCouriers = couriers.filter((courier) => courier._id !== deletingID)

          setCouriers(filteredCouriers)

          setDeletingID(null)

        } else {

          const response = await createCourier(newCourier)

          setCouriers([...couriers, response.data])

        }

          setFullname("")

          setEmail("")

          setPhone("")

          setVehicle("")

      } catch (error) {
        console.log(error.message)
      }
    }

    function updateCourier(courier) {
      setEditingID(courier._id)

      setDeletingID(null)

      setFullname(courier.fullname)

      setEmail(courier.email)

      setPhone(courier.phone)

      setVehicle(courier.vehicle)
    }

    function deleteCourier(courier) {
      setDeletingID(courier._id)

      setEditingID(null)

      setFullname(courier.fullname)

      setEmail(courier.email)

      setPhone(courier.phone)

      setVehicle(courier.vehicle)
    }


    useEffect(() => {
      fetchCouriers();
    }, [])



  return (
    <div>

      <CourierForm
      fullname={fullname}
      setFullname={setFullname}
      email={email}
      setEmail={setEmail}
      phone={phone}
      setPhone={setPhone}
      vehicle={vehicle}
      setVehicle={setVehicle}
      editingID={editingID}
      setEditingID={setEditingID}
      deletingID={deletingID}
      setDeletingID={setDeletingID}
      courierSubmit={courierSubmit}
      />

      <div>
        {couriers.map((courier) => (
          <CourierCard
            key={courier._id}
            courier={courier}
            updateCourier={updateCourier}
            deleteCourier={deleteCourier}
      />
    ))}
      </div>
    </div>
  )
}
