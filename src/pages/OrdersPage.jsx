import useCart from '../hooks/useCart.js'

function OrdersPage() {
  const { orders } = useCart()

  if (orders.length === 0) {
    return (
      <div>
        <h2>My Orders</h2>
        <p className="muted">You have no orders yet.</p>
      </div>
    )
  }

  return (
    <div>
      <h2>My Orders</h2>

      {orders.map((order) => (
        <div className="card" key={order.id}>
          <h3>Order #{order.id}</h3>

          <p>Name: {order.name}</p>

          <p>Mahallah: {order.mahallah}</p>

          <p>Pickup Time: {order.pickupTime}</p>

          <p>Date: {order.date}</p>

          <h4>Items</h4>

          <ul>
            {order.items.map((line) => (
              <li key={line.item.id}>
                {line.item.name} × {line.qty}
              </li>
            ))}
          </ul>

          <p className="cart-total">
            Total: RM {order.total.toFixed(2)}
          </p>
        </div>
      ))}
    </div>
  )
}

export default OrdersPage