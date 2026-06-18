import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';
import CartItem from './CartItem';

// Import a local placeholder image that is guaranteed to exist in the repository asset folder
import placeholderImage from './assets/images/landing_page_slide_image.png';

function ProductList() {
    const [showCart, setShowCart] = useState(false);
    const [addedToCart, setAddedToCart] = useState({});
    const dispatch = useDispatch();
    
    const cartItems = useSelector(state => state.cart.items);
    const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

    const plantsArray = [
        {
            category: "Air Purifying Plants",
            plants: [
                { name: "Snake Plant", image: placeholderImage, description: "Produces oxygen at night, improving air quality.", cost: "$15" },
                { name: "Spider Plant", image: placeholderImage, description: "Filters formaldehyde and xylene from the air.", cost: "$12" },
                { name: "Peace Lily", image: placeholderImage, description: "Removes mold spores and purifies surroundings.", cost: "$18" }
            ]
        },
        {
            category: "Aromatic Plants",
            plants: [
                { name: "Lavender", image: placeholderImage, description: "Calming scent, perfect for relaxation and stress relief.", cost: "$20" },
                { name: "Jasmine", image: placeholderImage, description: "Sweet, exotic fragrance that intensifies at night.", cost: "$22" },
                { name: "Mint", image: placeholderImage, description: "Refreshing aroma, great for culinary use and teas.", cost: "$10" }
            ]
        }
    ];

    const handleAddToCart = (product) => {
        dispatch(addItem(product));
        setAddedToCart((prevState) => ({
            ...prevState,
            [product.name]: true,
        }));
    };

    const handleCartClick = (e) => {
        e.preventDefault();
        setShowCart(true);
    };

    const handleContinueShopping = () => {
        setShowCart(false);
    };

    const styleObj = {
        backgroundColor: '#4CAF50',
        color: '#fff',
        padding: '15px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '20px',
    };

    const styleA = {
        color: 'white',
        fontSize: '30px',
        textDecoration: 'none',
    };

    return (
        <div>
            <div className="navbar" style={styleObj}>
                <div className="tag">
                    <div className="luxury">
                        <a href="#" onClick={handleContinueShopping} style={{ textDecoration: 'none', color: 'white' }}>
                            <div>
                                <h3 style={{ margin: '0' }}>Paradise Nursery</h3>
                                <i style={{ fontSize: '12px' }}>Where Greenery Meets Serenity</i>
                            </div>
                        </a>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                    <div>
                        <a href="#" onClick={handleContinueShopping} style={styleA}>Plants</a>
                    </div>
                    <div>
                        <a href="#" onClick={handleCartClick} style={styleA}>
                            <h1 className="cart">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="9" cy="21" r="1"></circle>
                                    <circle cx="20" cy="21" r="1"></circle>
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                                </svg>
                                {totalCartItems > 0 && <span className="cart_quantity_count">{totalCartItems}</span>}
                            </h1>
                        </a>
                    </div>
                </div>
            </div>

            {!showCart ? (
                <div className="product-grid">
                    {plantsArray.map((categoryObj, index) => (
                        <div key={index} className="category-section">
                            <h2 className="category-title">{categoryObj.category}</h2>
                            <div className="product-list">
                                {categoryObj.plants.map((plant, plantIndex) => (
                                    <div className="product-card" key={plantIndex}>
                                        <img className="product-image" src={plant.image} alt={plant.name} />
                                        <div className="product-title">{plant.name}</div>
                                        <div className="product-description">{plant.description}</div>
                                        <div className="product-cost">{plant.cost}</div>
                                        <button 
                                            className="product-button" 
                                            disabled={addedToCart[plant.name]}
                                            onClick={() => handleAddToCart(plant)}
                                        >
                                            {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <CartItem onContinueShopping={handleContinueShopping} />
            )}
        </div>
    );
}

export default ProductList;