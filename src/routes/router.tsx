import { Routes, Route } from "react-router-dom"
import Home from "../pages/home"
import Client from "../pages/client"
import Consumer from "../pages/consumer"


export default function router() {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/client" element={<Client />} />
        <Route path="/consumer" element={<Consumer />} />
      </Routes>
  )
}