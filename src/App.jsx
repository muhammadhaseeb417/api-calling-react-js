import { useEffect, useState } from 'react'
import RandomUserApiCalling from './api/api_calling'

function App() {
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    RandomUserApiCalling().then((data) => console.log(data))
  }, [])

  return (
    <>
      <h1>Api Calling in React App</h1>
    </>
  )
}

export default App
