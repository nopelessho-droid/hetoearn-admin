import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Jobs from './pages/Jobs'
import Users from './pages/Users'
import Payments from './pages/Payments'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/jobs' element={<Jobs />} />
        <Route path='/users' element={<Users />} />
        <Route path='/payments' element={<Payments />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
