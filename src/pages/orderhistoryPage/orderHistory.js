import { useSelector } from "react-redux";
import { useParams } from "react-router";
import './orderHistory.css'

function OrderHistory() {

  const { id } = useParams();
  const User = useSelector((state) =>
    state.auth.users.find((user) => user.id == id)
  );

  const orderhistory = User?.orderhistory || [];

  return (
    <>
      <h1>Order History</h1>

      {orderhistory.length === 0 ? (
        <p>No order history found.</p>
      ) : (
        orderhistory.map((order) => (
          <div key={index} className="outer">
            <h3>Order</h3>

            {order.map((item) => (
              <div key={item.id} className="inner">
                <span><b>Name:</b> {item.name}</span>
                <span><b>Qty:</b> {item.Quantity}</span>
                <span><b>Price:</b> ₹{item.price}</span>
              </div>
            ))}
          </div>
        ))
      )}
    </>
  );
}

export default OrderHistory;
