import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header({ cartItemCount }) {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <h1>쇼핑몰</h1>
          </Link>
          <nav className="nav">
            <Link to="/" className="nav-link">상품 목록</Link>
            <Link to="/cart" className="nav-link cart-link">
              장바구니
              {cartItemCount > 0 && (
                <span className="cart-badge">{cartItemCount}</span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
