import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../services/api';
import './ProductList.css';

function ProductList({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchKeyword, setSearchKeyword] = useState('');

  const categories = ['all', '전자제품', '의류', '가구', '도서'];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAllProducts();
      setProducts(response.data);
    } catch (error) {
      console.error('상품 목록을 불러오는데 실패했습니다:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = async (category) => {
    setSelectedCategory(category);
    setSearchKeyword('');

    try {
      setLoading(true);
      if (category === 'all') {
        const response = await productAPI.getAllProducts();
        setProducts(response.data);
      } else {
        const response = await productAPI.getProductsByCategory(category);
        setProducts(response.data);
      }
    } catch (error) {
      console.error('상품 목록을 불러오는데 실패했습니다:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchKeyword.trim()) {
      fetchProducts();
      return;
    }

    try {
      setLoading(true);
      const response = await productAPI.searchProducts(searchKeyword);
      setProducts(response.data);
      setSelectedCategory('all');
    } catch (error) {
      console.error('상품 검색에 실패했습니다:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container"><div className="loading">로딩 중...</div></div>;
  }

  return (
    <div className="container">
      <div className="product-list-header">
        <h2>상품 목록</h2>

        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="상품 검색..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button">검색</button>
        </form>

        <div className="category-filter">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`category-button ${selectedCategory === category ? 'active' : ''}`}
            >
              {category === 'all' ? '전체' : category}
            </button>
          ))}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="no-products">상품이 없습니다.</div>
      ) : (
        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <Link to={`/products/${product.id}`} className="product-link">
                <div className="product-image">
                  <img src={product.imageUrl} alt={product.name} />
                </div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">
                      {product.price.toLocaleString()}원
                    </span>
                    <span className="product-stock">
                      재고: {product.stock}개
                    </span>
                  </div>
                </div>
              </Link>
              <button
                onClick={() => addToCart(product)}
                className="add-to-cart-button"
                disabled={product.stock === 0}
              >
                {product.stock === 0 ? '품절' : '장바구니 담기'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
