function Cart({ cart }) {
  return (
    <section className="cart-section">
      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>No Items Added</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="cart-item">
            <p>{item.title}</p>
            <span>₹ {item.price}</span>
          </div>
        ))
      )}
    </section>
  )
}

export default Cart