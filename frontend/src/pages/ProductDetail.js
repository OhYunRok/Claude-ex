import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../services/api';
import './ProductDetail.css';

function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getProductById(id);
      setProduct(response.data);
    } catch (error) {
      console.error('상품을 불러오는데 실패했습니다:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert(`${product.name} ${quantity}개가 장바구니에 추가되었습니다.`);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  if (loading) {
    return <div className="container"><div className="loading">로딩 중...</div></div>;
  }

  if (!product) {
    return <div className="container"><div className="error">상품을 찾을 수 없습니다.</div></div>;
  }

  return (
    <div className="container">
      <button onClick={() => navigate(-1)} className="back-button">← 뒤로 가기</button>

      <div className="product-detail">
        <div className="product-detail-image">
          <img src={product.imageUrl} alt={product.name} />
        </div>

        <div className="product-detail-info">
          <span className="product-detail-category">{product.category}</span>
          <h2 className="product-detail-name">{product.name}</h2>
          <p className="product-detail-description">{product.description}</p>

          <div className="product-detail-price">
            {product.price.toLocaleString()}원
          </div>

          <div className="product-detail-stock">
            재고: {product.stock}개
          </div>

          <div className="quantity-selector">
            <label>수량:</label>
            <div className="quantity-controls">
              <button
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
                className="quantity-button"
              >
                -
              </button>
              <span className="quantity-display">{quantity}</span>
              <button
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= product.stock}
                className="quantity-button"
              >
                +
              </button>
            </div>
          </div>

          <div className="product-detail-actions">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="add-to-cart-btn"
            >
              {product.stock === 0 ? '품절' : '장바구니 담기'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
