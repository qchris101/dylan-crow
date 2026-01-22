import {Route, Routes } from "react-router"
import './App.css'
import HomePage from "./routes/HomePage"
import AboutPage from "./routes/AboutPage"
import WorkPage from "./routes/WorkPage"
import ContactPage from "./routes/ContactPage"
import Navbar from "./components/Navbar"

export default function App() {

  return(
    <>
    <html className="bg-[#050C12]"/>
    <Navbar />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/About" element={<AboutPage />} />
      <Route path="/Work" element={<WorkPage />} />
      <Route path="/Contact" element={<ContactPage />} />
    </Routes>
    </>
  )
}