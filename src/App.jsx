import { Link, Outlet } from 'react-router-dom'
import './App.css'

function App () {
  return (
    <div className="App">
      <header>
        <h1>Seuss Treasury</h1>

        <nav>
          <Link to="/">Books</Link>
          <Link to="/quotes">Quotes</Link>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default App