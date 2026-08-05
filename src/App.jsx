import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar/NavBar'
import ContactHeader from './components/ContactHeader/ContactHeader'
import ContactForm from './components/ContactForm/ContactForm'

function App() {
  const [count, setCount] = useState(0)

  return (
      <div>
        <NavBar />
        <ContactHeader />
        <ContactForm />
      </div>
  )
}

export default App
