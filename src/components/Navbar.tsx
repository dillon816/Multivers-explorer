import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">Multivers Explorer</Link>
    </header>
  )
}