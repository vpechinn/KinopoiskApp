import { Routes, Route } from 'react-router-dom'
import { Header } from './components/Header/Header'
import { Home } from './pages/Home/Home'
import { MovieDetail } from './pages/MovieDetail/MovieDetail'
import { Favorites } from './pages/Favorites/Favorites'
import { Compare } from './pages/Compare/Compare'

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/compare" element={<Compare />} />
      </Routes>
    </>
  )
}
