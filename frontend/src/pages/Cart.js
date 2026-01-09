import React from 'react';
import { Link } from 'react-router-dom';
import './Cart.css';

function Cart({ cart, updateQuantity, removeFromCart, clearCart }) {
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('장바구니가 비어있습니다.');
      return;
    }

    alert(`총 ${calculateTotal().toLocaleString()}원 결제 진행\n(실제 결제 기능은 구현되지 않았습니다)`);
    clearCart();
  };

  if (cart.length === 0) {
    return (
      <div className="container">
        <div className="cart-empty">
          <h2>장바구니가 비어있습니다</h2>
          <Link to="/" className="continue-shopping">쇼핑 계속하기</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="cart">
        <div className="cart-header">
          <h2>장바구니</h2>
          <button onClick={clearCart} className="clear-cart-button">
            전체 삭제
          </button>
        </div>

        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <Link to={`/products/${item.id}`} className="cart-item-image">
                <img src={item.imageUrl} alt={item.name} />
              </Link>

              <div className="cart-item-details">
                <Link to={`/products/${item.id}`} className="cart-item-name">
                  {item.name}
                </Link>
                <p className="cart-item-category">{item.category}</p>
                <p className="cart-item-price">{item.price.toLocaleString()}원</p>
              </div>

              <div className="cart-item-quantity">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="quantity-btn"
                >
                  -
                </button>
                <span className="quantity">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="quantity-btn"
                  disabled={item.quantity >= item.stock}
                >
                  +
                </button>
              </div>

              <div className="cart-item-total">
                {(item.price * item.quantity).toLocaleString()}원
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="remove-item-button"
              >
                삭제
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="summary-row">
            <span>상품 수량:</span>
            <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}개</span>
          </div>
          <div className="summary-row total">
            <span>총 결제금액:</span>
            <span className="total-price">{calculateTotal().toLocaleString()}원</span>
          </div>
          <button onClick={handleCheckout} className="checkout-button">
            주문하기
          </button>
          <Link to="/" className="continue-shopping-link">
            쇼핑 계속하기
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
