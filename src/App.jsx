import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar/NavBar'
import ContactHeader from './components/ContactHeader/ContactHeader'

function App() {
  const [count, setCount] = useState(0)

  return (
      <div>
        <NavBar />
        <ContactHeader />
      </div>
  )
}

export default App
