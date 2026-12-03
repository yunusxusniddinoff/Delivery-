import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import CourierPage from './pages/CourierPage'
import OrderPage from './pages/OrderPage'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
      <h1 className='font-extrabold text-4xl'>🛵Delivery</h1>

      <div className='grid grid-cols-2 gap-5 px-3'>
        <span >Yetkazib beruvchi <CourierPage/></span>
        
        <span>Buyurtmalar <OrderPage/></span>
      </div>
   </div>
  )
}

export default App
