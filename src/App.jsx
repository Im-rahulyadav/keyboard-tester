import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import KeyboardTester from './KeyboardTester'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <KeyboardTester />
    </>
  )
}

export default App
