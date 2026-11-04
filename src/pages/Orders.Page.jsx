import { useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'

function OrdersPage() {
  const { orders } = useCart()
  const navigate = useNavigate()

  return (
    <section>
      <h2 className="section-title">Order History</h2>

      {orders.length === 0 ? (
        <p className="muted">You have no previous orders.</p>
      ) : (
        <div className="grid">
          {orders.map((order) => (
            <article className="card" key={order.id}>
              <h3>Order #{order.id}</h3>
              <p>Name: {order.name}</p>
              <p>Mahallah: {order.mahallah}</p>
              <p>Pickup time: {order.pickupTime}</p>
              <p>
                Total: RM {order.total.toFixed(2)}
              </p>
              <p className="muted">
                Placed: {new Date(order.placedAt).toLocaleString()}
              </p>

              <h4>Items</h4>
              <ul>
                {order.items.map((line) => (
                  <li key={line.item.id}>
                    {line.item.name} × {line.qty}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}

      <button
        type="button"
        className="btn"
        onClick={() => navigate('/')}
      >
        Back to Vendors
      </button>
    </section>
  )
}

export default OrdersPage