import Stripe from "stripe";

export default function OrderSummary({session}: {session: Stripe.Checkout.Session}) {
  return (
    <div>
      <h2>Order Summary</h2>
      <p>Order ID: {session.id}</p>
      <p>Total Amount: ${session.amount_total! / 100}</p>
      <div>
        <h3>Line Items</h3>
        {session.line_items?.data.map((item) => (
          <div key={item.id}>
            <p>{item.description}</p>
            <p>Quantity: {item.quantity}</p>
            <p>Price: ${item.amount_total / 100}</p>
          </div>
        ))}
      </div>
    </div>
  );
};