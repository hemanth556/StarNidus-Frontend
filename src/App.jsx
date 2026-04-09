import { useState } from 'react'
import NavBar from './Components/Common/NavBar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div data-theme="night">
     <NavBar/>
    </div>
  )
}

export default App
