import React, { useState, useEffect } from 'react';
import ProductCard from './components/ProductCard';

// Dummy data using the structure provided by the user
const dummyProducts = [
  {
    "id": 1,
    "title": "iPhone 9",
    "description": "An apple mobile which is nothing like apple. A truly innovative device that will change your life.",
    "price": 549,
    "discountPercentage": 12.96,
    "rating": 4.69,
    "stock": 94,
    "brand": "Apple",
    "category": "smartphones",
    "thumbnail": "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg",
    "images": [
      "https://cdn.dummyjson.com/product-images/1/1.jpg",
      "https://cdn.dummyjson.com/product-images/1/2.jpg",
      "https://cdn.dummyjson.com/product-images/1/3.jpg",
      "https://cdn.dummyjson.com/product-images/1/4.jpg",
      "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg"
    ]
  },
  {
    "id": 2,
    "title": "iPhone X",
    "description": "SIM-Free, Model A19211 6.5-inch Super Retina HD display with OLED technology A12 Bionic chip with ...",
    "price": 899,
    "discountPercentage": 17.94,
    "rating": 4.44,
    "stock": 34,
    "brand": "Apple",
    "category": "smartphones",
    "thumbnail": "https://cdn.dummyjson.com/product-images/2/thumbnail.jpg",
    "images": [
      "https://cdn.dummyjson.com/product-images/2/1.jpg",
      "https://cdn.dummyjson.com/product-images/2/2.jpg",
      "https://cdn.dummyjson.com/product-images/2/3.jpg",
      "https://cdn.dummyjson.com/product-images/2/thumbnail.jpg"
    ]
  },
  {
    "id": 3,
    "title": "Samsung Universe 9",
    "description": "Samsung's new variant which goes beyond Galaxy to the Universe",
    "price": 1249,
    "discountPercentage": 15.46,
    "rating": 4.09,
    "stock": 36,
    "brand": "Samsung",
    "category": "smartphones",
    "thumbnail": "https://cdn.dummyjson.com/product-images/3/thumbnail.jpg",
    "images": [
      "https://cdn.dummyjson.com/product-images/3/1.jpg"
    ]
  },
  {
    "id": 4,
    "title": "OPPOF19",
    "description": "OPPO F19 is officially announced on April 2021. The smartphone is powered by a Qualcomm Snapdragon.",
    "price": 280,
    "discountPercentage": 17.91,
    "rating": 4.3,
    "stock": 123,
    "brand": "OPPO",
    "category": "smartphones",
    "thumbnail": "https://cdn.dummyjson.com/product-images/4/thumbnail.jpg",
    "images": [
      "https://cdn.dummyjson.com/product-images/4/1.jpg",
      "https://cdn.dummyjson.com/product-images/4/2.jpg",
      "https://cdn.dummyjson.com/product-images/4/3.jpg",
      "https://cdn.dummyjson.com/product-images/4/4.jpg",
      "https://cdn.dummyjson.com/product-images/4/thumbnail.jpg"
    ]
  }
];

function App() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1)

  // Mocking the data fetch
  useEffect(() => {
    // In the future, you can replace this with your actual fetch call
    const gettingProducts = async() => {
      const url = `https://api.freeapi.app/api/v1/public/randomproducts?page=${page}&limit=10`;
      const options = {method: 'GET', headers: {accept: 'application/json'}};

      try {
        const response = await fetch(url, options);
        const productFetched = await response.json();
        console.log(productFetched.data.data);
        setProducts(productFetched.data.data || []);
      } catch (error) {
        console.error(error);
      }
    }
    gettingProducts();
  }, [page]);

  return (
    <div className="app-container">
      <h1 className="app-title">Featured Products</h1>
      <p className="app-subtitle">Discover our latest collection of premium devices</p>
      
      {products && products.length > 0 ? (
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="loading-state">Loading products...</div>
      )}

      <div className="pagination">
        <button 
          className="pagination-button" 
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          Previous Page
        </button>
        <span className="page-indicator">Page {page}</span>
        <button 
          className="pagination-button" 
          onClick={() => setPage(p => p + 1)}
        >
          Next Page
        </button>
      </div>
    </div>
  );
}

export default App;
