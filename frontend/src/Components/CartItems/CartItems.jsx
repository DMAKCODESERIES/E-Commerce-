import "./CartItems.css";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../../feaures/productsSlice";
import remove_icon from "../../Components/Assets/cart_cross_icon.png";

export const CartItems = () => {
  const dispatch = useDispatch();
  const all_products = useSelector((state) => state.products.list);
  const cart = useSelector((state) => state.products.cart);
  const cartTotalAmount = useSelector(
    (state) => state.products.cartTotalAmount
  );

  return (
    <div className="cartitems">
      <div className="cartitems-formait-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      <div>
        {all_products.map((item) =>
          cart[item.id] > 0 ? (
            <div key={item.id}>
              <div className="cartitems-format cartitems-formait-main">
                <img
                  src={`http://127.0.0.1:8000/storage/${item.imageUrl}`}
                  alt=""
                  className="carticon-product-icon"
                />
                <p>{item.name}</p>
                <p>${item.new_price}</p>
                <button className="cartitems-quantity">{cart[item.id]}</button>
                <p>${item.new_price * cart[item.id]}</p>
                <img
                  className="cartitems-remove-icon"
                  src={remove_icon}
                  alt="Remove"
                  onClick={() => dispatch(removeFromCart(item.id))}
                />
              </div>
              <hr />
            </div>
          ) : cart[item.id] === 0 ? (
            <p key={`empty-${item.id}`}>No products Found</p>
          ) : null
        )}

        <div className="cartitems-down">
          <div className="cartitems-total">
            <h1>Cart Total</h1>
            <div>
              <div className="cartitems-total-item">
                <p>Subtotal</p>
                <p>${cartTotalAmount}</p>
              </div>
              <hr />
              <div className="cartitems-total-item">
                <p>Shipping Fee</p>
                <p>Free</p>
              </div>
              <hr />
              <div className="cartitems-total-item">
                <h3>Total</h3>
                <h3>${cartTotalAmount}</h3>
              </div>
              <button>Proceed To CheckOut</button>
            </div>
          </div>
          <div className="cartitems-prmocode">
            <p>If you have a promo code, Enter here</p>
            <div className="cartitem-promobox">
              <input type="text" placeholder="promo code" />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
