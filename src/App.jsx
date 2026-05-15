import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Noticia from './pages/Noticia.jsx'
import Bibliografia from './pages/Bibliografia.jsx'
import Contact from './pages/Contact.jsx'
import Admin from './pages/Admin.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="app-root">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/noticias/:slug" element={<Noticia />} />
          <Route path="/bibliografia" element={<Bibliografia />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
