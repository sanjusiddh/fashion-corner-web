import { Link } from 'react-router-dom';
import { useCart } from './context/CartContext';

export default function CartPage() {
  const { items, totalItems, totalPrice, removeFromCart, updateQuantity } = useCart();

  return (
    <main className="cart-page section">
      <span className="eyebrow">YOUR PERSONAL SELECTION</span>
      <h1>Your Shopping Bag</h1>
      <p className="page-intro">
        Thoughtfully chosen pieces, waiting to become part of your wardrobe.
      </p>

      {items.length === 0 ? (
        <div className="empty-cart">
          <h2>Your bag is waiting.</h2>
          <p>You haven't added anything to your collection yet.</p>
          <Link className="gold-button" to="/collections">
            DISCOVER THE COLLECTION
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h2>{item.name}</h2>
                  <p>₹{item.price.toLocaleString('en-IN')}</p>
                  {item.size && <p>Size: {item.size}</p>}
                  {item.colour && <p>Colour: {item.colour}</p>}

                  <div className="quantity-control">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    REMOVE
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>
            <p>Items: {totalItems}</p>
            <div className="summary-total">
              <span>Subtotal</span>
              <strong>₹{totalPrice.toLocaleString('en-IN')}</strong>
            </div>
            <p className="cart-note">Shipping and taxes will be calculated at checkout.</p>
            <button className="gold-button" disabled>
              CHECKOUT — COMING SOON
            </button>
            <Link to="/collections" className="continue-shopping">
              CONTINUE SHOPPING →
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}