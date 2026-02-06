import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import DesignOne from './pages/DesignOne'
import DesignTwo from './pages/DesignTwo'
import DesignThree from './pages/DesignThree'
import DesignFour from './pages/DesignFour'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/1" element={<DesignOne />} />
        <Route path="/2" element={<DesignTwo />} />
        <Route path="/3" element={<DesignThree />} />
        <Route path="/4" element={<DesignFour />} />
      </Routes>
    </BrowserRouter>
  )
}
