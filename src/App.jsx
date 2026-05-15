import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import Footer from './components/Footer'
import Cart from './components/Cart'
import productsData from './components/data/product'

function App() {
  const [cart, setCart] = useState([])

  function addToCart(product) {
    setCart([...cart, product])
  }

  return (
    <div>
      <Navbar cartCount={cart.length} />
      <Hero />
      <Products products={productsData} addToCart={addToCart} />
      <Cart cart={cart} />
      <Footer />
    </div>
  )
}

export default App