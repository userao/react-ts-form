import { Link } from "react-router-dom"

export default function Main() {
  return <header>
    <Link to="login"><button>Зайти</button></Link>
    <Link to="register"><button>Зарегистрироваться</button></Link>
  </header>
}