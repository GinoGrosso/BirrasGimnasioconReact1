import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ClaseDetail from './pages/ClaseDetail'
import NotFound from './pages/NotFound'

function App() {
  return (
    <>
      <BrowserRouter>
         <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/clase/:id" element={<ClaseDetail />} />
            <Route path="*" element={<NotFound />} />
         </Routes>      
      </BrowserRouter>
      
    </>
  )
}

export default App
