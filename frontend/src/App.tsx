import { Route, Routes } from 'react-router'
import Home from './pages/Home.tsx'
import Subpage from './pages/Subpage.tsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/subpage-1" element={<Subpage />} />
      <Route path="/subpage-2" element={<Subpage />} />
    </Routes>
  )
}

export default App
