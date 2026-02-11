import style from "./style.module.scss"
import logo from "../../assets/dipedra-logo.svg"

export function Header() {
  return (
    <header className={style.header}>
      <img src={logo} alt="Logo Dipedra" />
      <div>
        <a href="#">Home</a>
        <a href="#">Catálogo</a>
        <a href="#">Orçamento</a>
        <a href="#">Sobre Nós</a>
      </div>
    </header>
  )
}
