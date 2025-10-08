import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import DetailPage from './components/DetailPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail/:section/:year/:title" element={<DetailPage />} />
      </Routes>
    </BrowserRouter>
  )
}
