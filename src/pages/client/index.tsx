import { Link } from "react-router-dom"

export default function Client() {
  return (
    <>
      <h1>🏠 Página Inicial para o client</h1>

      <Link className="linkClient" to="/">Home</Link>
    </>
  )
}