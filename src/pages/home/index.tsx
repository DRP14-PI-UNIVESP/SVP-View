import { Link } from "react-router-dom"
import style from "./style.module.scss"

export default function Home() {
  return (
    <div className={style.boxMainHome}>
    <h1>🏠 Página Inicial</h1>
      <nav className="menu">
        <Link className={style.linkClient} to="/client">Pagina client</Link>
        <Link className={style.linkConsumer} to="/consumer">Pagina consumidor</Link>
      </nav>
    </div>
  )
}
