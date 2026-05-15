function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h1 className="logo">ShopEase</h1>

      <ul className="nav-links">
        <li>Home</li>
        <li>Products</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      <button className="cart-btn">
        Cart ({cartCount})
      </button>
    </nav>
  )
}

export default Navbar