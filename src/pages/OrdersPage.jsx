import { useMyOrders } from '../hooks/useMyOrders.js'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import OrderStatus from '../components/OrderStatus.jsx'
import OrderActions from '../components/OrderActions.jsx'

function OrdersPage() {
  const { orders, loading, error } = useMyOrders()

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <ErrorMessage message={error} />
  }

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
          <h3>{order.vendorName}</h3>

          <p>Pickup: {order.pickupTime}</p>

          <OrderStatus status={order.status} />
          {order.status === 'Received' && <OrderActions order={order} />}

          <p>
            {order.items
              .map((i) => `${i.qty}× ${i.name}`)
              .join(', ')}
          </p>

          <p>
            Placed:{' '}
            {order.createdAt
              ? order.createdAt.toDate().toLocaleString('en-MY')
              : 'just now'}
          </p>

          <p className="cart-total">
            Total: RM {order.total.toFixed(2)}
          </p>
        </div>
      ))}
    </div>
  )
}

export default OrdersPage