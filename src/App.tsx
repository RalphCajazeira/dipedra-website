import style from "./App.module.scss"
import { Footer } from "./components/Footer"
import { Header } from "./components/Header"

function App() {
  return (
    <div className={style.container}>
      <Header />
      <main></main>
      <Footer />
    </div>
  )
}

export default App
