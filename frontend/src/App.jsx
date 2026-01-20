import { useState, useEffect } from 'react';
import './App.css';

// Mock data for products
const mockProducts = [
  {
    id: 1,
    name: 'Wireless Bluetooth Headphones',
    price: 89.99,
    category: 'Electronics',
    subcategory: 'Audio',
    description: 'Premium wireless headphones with noise cancellation and 30-hour battery life',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    availability: 'In Stock',
    rating: 4.5,
    reviews: 128
  },
  {
    id: 2,
    name: 'Gaming Laptop',
    price: 1299.99,
    category: 'Electronics',
    subcategory: 'Computers',
    description: 'High-performance gaming laptop with RTX 4070 and 32GB RAM',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w-400',
    availability: 'In Stock',
    rating: 4.7,
    reviews: 89
  },
  {
    id: 3,
    name: 'Smart Watch Series 8',
    price: 299.99,
    category: 'Electronics',
    subcategory: 'Wearables',
    description: 'Advanced smartwatch with health monitoring and GPS',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w-400',
    availability: 'In Stock',
    rating: 4.3,
    reviews: 256
  },
  {
    id: 4,
    name: 'Running Shoes',
    price: 129.99,
    category: 'Sports',
    subcategory: 'Footwear',
    description: 'Professional running shoes with cushion technology',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    availability: 'In Stock',
    rating: 4.6,
    reviews: 312
  },
  {
    id: 5,
    name: 'Coffee Maker',
    price: 149.99,
    category: 'Home',
    subcategory: 'Appliances',
    description: 'Programmable coffee maker with thermal carafe',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
    availability: 'Only 3 left',
    rating: 4.4,
    reviews: 178
  },
  {
    id: 6,
    name: 'Backpack',
    price: 59.99,
    category: 'Fashion',
    subcategory: 'Bags',
    description: 'Water-resistant backpack with laptop compartment',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    availability: 'In Stock',
    rating: 4.2,
    reviews: 94
  },
  {
    id: 7,
    name: 'Fiction Novel Collection',
    price: 39.99,
    category: 'Books',
    subcategory: 'Fiction',
    description: 'Bestselling fiction novels box set',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
    availability: 'In Stock',
    rating: 4.8,
    reviews: 203
  },
  {
    id: 8,
    name: 'Yoga Mat',
    price: 34.99,
    category: 'Sports',
    subcategory: 'Fitness',
    description: 'Non-slip yoga mat with carrying strap',
    image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400',
    availability: 'In Stock',
    rating: 4.1,
    reviews: 67
  }
];

// Mock user data
const mockUser = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  addresses: [
    { id: 1, street: '123 Main St', city: 'New York', state: 'NY', zip: '10001', isDefault: true },
    { id: 2, street: '456 Park Ave', city: 'Los Angeles', state: 'CA', zip: '90001', isDefault: false }
  ],
  orders: [
    { id: 'ORD001', date: '2024-01-15', total: 299.99, status: 'Delivered' },
    { id: 'ORD002', date: '2024-01-20', total: 89.99, status: 'Shipped' }
  ]
};

function App() {
  // User State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(mockUser);
  const [isAdmin, setIsAdmin] = useState(false);
  
  // Product State
  const [products, setProducts] = useState(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('default');
  
  // Cart State
  const [cart, setCart] = useState([]);
  const [cartVisible, setCartVisible] = useState(false);
  
  // Checkout State
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('creditCard');
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  
  // Admin State
  const [adminProducts, setAdminProducts] = useState(mockProducts);
  const [isEditingProduct, setIsEditingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  // Registration/Login State
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  
  // Categories
  const categories = ['All', 'Electronics', 'Sports', 'Home', 'Fashion', 'Books'];

  // Calculate cart total
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartItemsCount = cart.reduce((count, item) => count + item.quantity, 0);

  // Filter and sort products
  useEffect(() => {
    let result = [...products];
    
    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter(product => product.category === selectedCategory);
    }
    
    // Filter by search query
    if (searchQuery) {
      result = result.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Sort products
    switch(sortOption) {
      case 'priceLowHigh':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'priceHighLow':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'popularity':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    
    setFilteredProducts(result);
  }, [selectedCategory, searchQuery, sortOption, products]);

  // Cart Functions
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(cart.map(item => 
      item.id === productId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Checkout Functions
  const proceedToCheckout = () => {
    setCheckoutStep(1);
    setCartVisible(false);
  };

  const handleCheckout = () => {
    if (checkoutStep === 1 && selectedAddress) {
      setCheckoutStep(2);
    } else if (checkoutStep === 2) {
      setCheckoutStep(3);
    } else if (checkoutStep === 3) {
      setOrderConfirmed(true);
      // In real app, this would process payment and create order
      setTimeout(() => {
        setCheckoutStep(0);
        setOrderConfirmed(false);
        clearCart();
        alert('Order placed successfully!');
      }, 2000);
    }
  };

  // Admin Functions
  const addProduct = () => {
    const newProduct = {
      id: adminProducts.length + 1,
      name: 'New Product',
      price: 0,
      category: 'Electronics',
      subcategory: 'General',
      description: 'Product description',
      image: 'https://via.placeholder.com/400',
      availability: 'In Stock',
      rating: 0,
      reviews: 0
    };
    setAdminProducts([...adminProducts, newProduct]);
    setEditingProduct(newProduct);
    setIsEditingProduct(true);
  };

  const saveProduct = () => {
    setIsEditingProduct(false);
    setEditingProduct(null);
    // In real app, this would save to backend
    alert('Product saved successfully!');
  };

  const deleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setAdminProducts(adminProducts.filter(p => p.id !== productId));
      setProducts(products.filter(p => p.id !== productId));
    }
  };

  // Auth Functions
  const handleLogin = (e) => {
    e.preventDefault();
    // Mock authentication
    if (loginData.email && loginData.password) {
      setIsLoggedIn(true);
      if (loginData.email === 'admin@example.com') {
        setIsAdmin(true);
      }
      setShowLogin(false);
      setLoginData({ email: '', password: '' });
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (registerData.password === registerData.confirmPassword) {
      setIsLoggedIn(true);
      setUser({
        ...user,
        name: registerData.name,
        email: registerData.email
      });
      setShowRegister(false);
      setRegisterData({ name: '', email: '', password: '', confirmPassword: '' });
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAdmin(false);
  };

  // Render Functions
  const renderHeader = () => (
    <header className="header">
      <div className="header-container">
        <div className="logo" onClick={() => setCheckoutStep(0)} style={{cursor: 'pointer'}}>
          <span className="logo-text">ShopEasy</span>
        </div>
        
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="search-button">Search</button>
        </div>
        
        <div className="header-actions">
          {isLoggedIn ? (
            <>
              <div className="user-menu">
                <span>Hello, {user.name}</span>
                <div className="dropdown">
                  <button className="dropdown-btn">Account</button>
                  <div className="dropdown-content">
                    <a onClick={() => {/* Profile management */}}>Profile</a>
                    <a onClick={() => {/* Order history */}}>Orders</a>
                    <a onClick={() => {/* Address management */}}>Addresses</a>
                    {isAdmin && <a onClick={() => setIsAdmin(true)}>Admin Panel</a>}
                    <a onClick={handleLogout}>Sign Out</a>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="auth-buttons">
              <button className="auth-btn" onClick={() => setShowLogin(true)}>Sign In</button>
              <button className="auth-btn" onClick={() => setShowRegister(true)}>Register</button>
            </div>
          )}
          
          <button className="cart-btn" onClick={() => setCartVisible(!cartVisible)}>
            🛒 Cart {cartItemsCount > 0 && <span className="cart-count">{cartItemsCount}</span>}
          </button>
        </div>
      </div>
      
      <nav className="navbar">
        <div className="nav-categories">
          {categories.map(category => (
            <button
              key={category}
              className={`nav-category ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="nav-actions">
          <select 
            className="sort-select"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="default">Sort by: Featured</option>
            <option value="priceLowHigh">Price: Low to High</option>
            <option value="priceHighLow">Price: High to Low</option>
            <option value="popularity">Customer Reviews</option>
          </select>
        </div>
      </nav>
    </header>
  );

  const renderProductCard = (product) => (
    <div key={product.id} className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <div className="product-rating">
          ⭐ {product.rating} ({product.reviews})
        </div>
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-price">${product.price.toFixed(2)}</div>
        <div className="product-availability">{product.availability}</div>
        <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
        {isAdmin && (
          <div className="admin-actions">
            <button className="edit-btn" onClick={() => {
              setEditingProduct(product);
              setIsEditingProduct(true);
            }}>Edit</button>
            <button className="delete-btn" onClick={() => deleteProduct(product.id)}>Delete</button>
          </div>
        )}
      </div>
    </div>
  );

  const renderCart = () => (
    <div className={`cart-sidebar ${cartVisible ? 'visible' : ''}`}>
      <div className="cart-header">
        <h3>Shopping Cart ({cartItemsCount} items)</h3>
        <button className="close-cart" onClick={() => setCartVisible(false)}>×</button>
      </div>
      
      {cart.length === 0 ? (
        <div className="empty-cart">Your cart is empty</div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <div className="cart-item-price">${item.price.toFixed(2)}</div>
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    <button 
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            
            <button className="checkout-btn" onClick={proceedToCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );

  const renderCheckout = () => {
    if (checkoutStep === 0) return null;
    
    const steps = ['Address', 'Payment', 'Review'];
    
    return (
      <div className="checkout-overlay">
        <div className="checkout-modal">
          <div className="checkout-header">
            <h2>Checkout</h2>
            <button className="close-checkout" onClick={() => setCheckoutStep(0)}>×</button>
          </div>
          
          <div className="checkout-steps">
            {steps.map((step, index) => (
              <div 
                key={step} 
                className={`checkout-step ${index < checkoutStep ? 'completed' : ''} ${index === checkoutStep - 1 ? 'active' : ''}`}
              >
                <div className="step-number">{index + 1}</div>
                <div className="step-label">{step}</div>
              </div>
            ))}
          </div>
          
          <div className="checkout-content">
            {checkoutStep === 1 && (
              <div className="address-selection">
                <h3>Select Delivery Address</h3>
                {user.addresses.map(address => (
                  <div 
                    key={address.id} 
                    className={`address-card ${selectedAddress?.id === address.id ? 'selected' : ''}`}
                    onClick={() => setSelectedAddress(address)}
                  >
                    <div className="address-details">
                      <strong>{address.street}</strong>
                      <p>{address.city}, {address.state} {address.zip}</p>
                    </div>
                    {address.isDefault && <span className="default-badge">Default</span>}
                  </div>
                ))}
                <button className="add-address-btn">Add New Address</button>
              </div>
            )}
            
            {checkoutStep === 2 && (
              <div className="payment-selection">
                <h3>Select Payment Method</h3>
                <div className="payment-options">
                  <label className={`payment-option ${paymentMethod === 'creditCard' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="creditCard"
                      checked={paymentMethod === 'creditCard'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    Credit/Debit Card
                  </label>
                  <label className={`payment-option ${paymentMethod === 'paypal' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="paypal"
                      checked={paymentMethod === 'paypal'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    PayPal
                  </label>
                  <label className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    Cash on Delivery
                  </label>
                </div>
              </div>
            )}
            
            {checkoutStep === 3 && (
              <div className="order-review">
                <h3>Review Your Order</h3>
                <div className="order-summary">
                  <div className="summary-section">
                    <h4>Delivery Address</h4>
                    {selectedAddress && (
                      <p>{selectedAddress.street}<br/>
                      {selectedAddress.city}, {selectedAddress.state} {selectedAddress.zip}</p>
                    )}
                  </div>
                  
                  <div className="summary-section">
                    <h4>Payment Method</h4>
                    <p>{paymentMethod === 'creditCard' ? 'Credit/Debit Card' : 
                        paymentMethod === 'paypal' ? 'PayPal' : 'Cash on Delivery'}</p>
                  </div>
                  
                  <div className="summary-section">
                    <h4>Order Items</h4>
                    {cart.map(item => (
                      <div key={item.id} className="order-item">
                        <span>{item.name} × {item.quantity}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="order-total">
                    <strong>Total: ${cartTotal.toFixed(2)}</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="checkout-actions">
            {checkoutStep > 1 && (
              <button className="back-btn" onClick={() => setCheckoutStep(checkoutStep - 1)}>
                Back
              </button>
            )}
            <button 
              className="continue-btn" 
              onClick={handleCheckout}
              disabled={checkoutStep === 1 && !selectedAddress}
            >
              {checkoutStep === 3 ? 'Place Order' : 'Continue'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderAdminPanel = () => (
    <div className="admin-panel">
      <div className="admin-header">
        <h2>Admin Dashboard</h2>
        <button className="back-to-shop" onClick={() => setIsAdmin(false)}>Back to Shop</button>
      </div>
      
      <div className="admin-controls">
        <button className="add-product-btn" onClick={addProduct}>Add New Product</button>
        <div className="stats">
          <div className="stat-card">
            <h3>Total Products</h3>
            <p>{adminProducts.length}</p>
          </div>
          <div className="stat-card">
            <h3>Orders Today</h3>
            <p>12</p>
          </div>
          <div className="stat-card">
            <h3>Revenue</h3>
            <p>$4,589.99</p>
          </div>
        </div>
      </div>
      
      {isEditingProduct && (
        <div className="product-editor">
          <h3>{editingProduct.id ? 'Edit Product' : 'Add Product'}</h3>
          <div className="editor-form">
            <input type="text" placeholder="Product Name" defaultValue={editingProduct.name} />
            <input type="number" placeholder="Price" defaultValue={editingProduct.price} />
            <textarea placeholder="Description" defaultValue={editingProduct.description} />
            <input type="text" placeholder="Image URL" defaultValue={editingProduct.image} />
            <select defaultValue={editingProduct.category}>
              <option>Electronics</option>
              <option>Sports</option>
              <option>Home</option>
              <option>Fashion</option>
              <option>Books</option>
            </select>
            <div className="editor-actions">
              <button className="save-btn" onClick={saveProduct}>Save</button>
              <button className="cancel-btn" onClick={() => setIsEditingProduct(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
      
      <div className="products-list">
        <h3>Product Management</h3>
        <div className="admin-products-grid">
          {adminProducts.map(product => (
            <div key={product.id} className="admin-product-card">
              <img src={product.image} alt={product.name} />
              <div className="admin-product-info">
                <h4>{product.name}</h4>
                <p>${product.price.toFixed(2)}</p>
                <p>{product.category}</p>
                <div className="admin-product-actions">
                  <button 
                    className="edit-btn"
                    onClick={() => {
                      setEditingProduct(product);
                      setIsEditingProduct(true);
                    }}
                  >
                    Edit
                  </button>
                  <button 
                    className="delete-btn"
                    onClick={() => deleteProduct(product.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderAuthModal = () => {
    if (showLogin) {
      return (
        <div className="auth-modal">
          <div className="auth-content">
            <h2>Sign In</h2>
            <form onSubmit={handleLogin}>
              <input
                type="email"
                placeholder="Email"
                value={loginData.email}
                onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={loginData.password}
                onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                required
              />
              <button type="submit" className="auth-submit-btn">Sign In</button>
            </form>
            <p className="auth-switch">
              New user? <button onClick={() => { setShowLogin(false); setShowRegister(true); }}>Register here</button>
            </p>
            <button className="close-auth" onClick={() => setShowLogin(false)}>×</button>
          </div>
        </div>
      );
    }
    
    if (showRegister) {
      return (
        <div className="auth-modal">
          <div className="auth-content">
            <h2>Register</h2>
            <form onSubmit={handleRegister}>
              <input
                type="text"
                placeholder="Full Name"
                value={registerData.name}
                onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={registerData.email}
                onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={registerData.password}
                onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
                required
              />
              <input
                type="password"
                placeholder="Confirm Password"
                value={registerData.confirmPassword}
                onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})}
                required
              />
              <button type="submit" className="auth-submit-btn">Register</button>
            </form>
            <p className="auth-switch">
              Already have an account? <button onClick={() => { setShowRegister(false); setShowLogin(true); }}>Sign in</button>
            </p>
            <button className="close-auth" onClick={() => setShowRegister(false)}>×</button>
          </div>
        </div>
      );
    }
    
    return null;
  };

  const renderMainContent = () => {
    if (isAdmin) {
      return renderAdminPanel();
    }
    
    return (
      <main className="main-content">
        <div className="hero-section">
          <h1>Welcome to ShopEasy</h1>
          <p>Discover amazing products at great prices</p>
        </div>
        
        <div className="featured-categories">
          <h2>Shop by Category</h2>
          <div className="categories-grid">
            {categories.slice(1).map(category => (
              <div 
                key={category} 
                className="category-card"
                onClick={() => setSelectedCategory(category)}
              >
                <h3>{category}</h3>
                <p>Shop now</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="products-section">
          <h2>{selectedCategory === 'All' ? 'All Products' : selectedCategory}</h2>
          <p className="results-count">Showing {filteredProducts.length} products</p>
          
          <div className="products-grid">
            {filteredProducts.map(renderProductCard)}
          </div>
        </div>
      </main>
    );
  };

  return (
    <div className="app">
      {renderHeader()}
      {renderCart()}
      {renderCheckout()}
      {renderAuthModal()}
      {renderMainContent()}
      
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>ShopEasy</h4>
            <p>Your one-stop shop for everything</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <a>Home</a>
            <a>Products</a>
            <a>About Us</a>
            <a>Contact</a>
          </div>
          <div className="footer-section">
            <h4>Customer Service</h4>
            <a>Help Center</a>
            <a>Returns</a>
            <a>Shipping Info</a>
            <a>Privacy Policy</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 ShopEasy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;