import { Link } from "react-router-dom";

export default function Consumer() {
  return (
    <>
      <h1>ℹ️ Pagina inicial para os consumidores do nossos clientes</h1>

      <Link className="linkClient" to="/">Home</Link>
    </>
  )
}
