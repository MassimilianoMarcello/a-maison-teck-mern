import { CardElement } from '@stripe/react-stripe-js';
import PropTypes from 'prop-types';
import './CartComponents.css';

const CartSummary = ({ totalPrice, items, onCheckout }) => (
    <div className="cart-summary">
        <div className="cart-summary-total">
            <span>Total</span>
            <span>{totalPrice.toFixed(2)} €</span>
        </div>
        <div className="stripe-card-wrapper">
            <CardElement />
        </div>
        <button
            className="btn-checkout"
            onClick={onCheckout}
            disabled={items.length === 0}
        >
            Checkout
        </button>
    </div>
);

CartSummary.propTypes = {
    totalPrice: PropTypes.number.isRequired,
    items: PropTypes.array.isRequired,
    onCheckout: PropTypes.func.isRequired,
};

export default CartSummary;
