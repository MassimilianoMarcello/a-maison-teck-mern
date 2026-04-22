import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import ProductCard from '../Product/ProductCard';
import './DiscountedProducts.css';

const DiscountedProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const carouselRef = useRef(null);
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5004/api';

    useEffect(() => {
        const fetchDiscountedProducts = async () => {
            try {
                const response = await axios.get(`${apiUrl}/products/products/discounted`);
                const sorted = response.data.sort((a, b) => b.discount - a.discount);
                setProducts(sorted);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDiscountedProducts();
    }, [apiUrl]);

    const scrollLeft = () => {
        carouselRef.current.scrollBy({ left: -280, behavior: 'smooth' });
    };

    const scrollRight = () => {
        carouselRef.current.scrollBy({ left: 280, behavior: 'smooth' });
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="discounted-products">
            <div className="deals-layout">

                {/* Promo text — colonna fissa sinistra */}
                <div className="deals-promo">
                    <span className="deals-tag">Limited Time</span>
                    <h2 className='deals-title'>Mega Deals</h2>
                    <p>Save big on electronics, gadgets, and more. Top discounts, updated daily.</p>
                </div>

                {/* Carousel — occupa il resto */}
                <div className="deals-carousel-wrapper">
                    <button className="carousel-button left" onClick={scrollLeft}>&#8249;</button>
                    <div className="deals-carousel" ref={carouselRef}>
                        {products.map(product => (
                            <div key={product._id} className="carousel-item">
                                <ProductCard product={product} variant="discounted" />
                            </div>
                        ))}
                    </div>
                    <button className="carousel-button right" onClick={scrollRight}>&#8250;</button>
                </div>

            </div>
        </div>
    );
};

export default DiscountedProducts;