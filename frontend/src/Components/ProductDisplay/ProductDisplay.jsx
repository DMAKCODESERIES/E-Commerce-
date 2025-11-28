import "./ProductDisplay.css";
import star_icon from "../../Components/Assets/star_icon.png";
import star_dull_icon from "../../Components/Assets/star_dull_icon.png";
import { useDispatch } from "react-redux";
import { addToCart } from "../../feaures/productsSlice";

export const ProductDisplay = (props) => {
  console.log("props", props);
  const { product } = props;
  const dispatch = useDispatch();
  const handleAddToCart = (id) => {
    dispatch(addToCart(id));
  };

  return (
    <div className="productdisplay">
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img
            src={`http://127.0.0.1:8000/storage/${product.imageUrl}`}
            alt={product.productName}
          />
          <img
            src={`http://127.0.0.1:8000/storage/${product.imageUrl}`}
            alt={product.productName}
          />
          <img
            src={`http://127.0.0.1:8000/storage/${product.imageUrl}`}
            alt={product.productName}
          />
          <img
            src={`http://127.0.0.1:8000/storage/${product.imageUrl}`}
            alt={product.productName}
          />
        </div>
        <div className="productdisplay-img">
          <img
            className="productdisplay-main-img"
            src={`http://127.0.0.1:8000/storage/${product.imageUrl}`}
            alt=""
          />
        </div>
      </div>
      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="productdisplay-right-stars">
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_dull_icon} alt="" />
          <p>(122)</p>
        </div>
        <div className="productdisplay-right-prices">
          <div className="productdisplay-right-price-old">
            ${product.old_price}
          </div>
          <div className="productdisplay-right-price-new">
            ${product.new_price}
          </div>
        </div>
        <div className="productdisplay-right-description">
          {product.description}
        </div>
        <div
          className={`fw-bold p-2 ${
            product.stock > 0 ? "text-success" : "text-danger"
          }`}
        >
          Stock: {product.stock ? product.stock : "Out of stock"}
        </div>
        <div className="productdisplay-right-size">
          <h1>Select Size</h1>
          <div className="productdisplay-right-sizes">
            {product.sizes.map((s, index) => {
              return (
                <div key={index}>
                  <>{s}</>
                </div>
              );
            })}
          </div>
          {product.stock ? (
            <button onClick={() => handleAddToCart(product.id)}>
              ADD TO CART
            </button>
          ) : (
            <button onClick={() => alert("Out of Stock")}>ADD TO CART</button>
          )}

          <p className="productdisplay-right-category">
            <span>Category :</span>
            {product.category.label}
          </p>
          <div className="productdisplay-right-category">
            {product.tags ? (
              <div className="d-flex gap-3 fw-bold p-2">
                <span>Tags :</span>
                {product.tags.map((t, i) => (
                  <div key={i}>{t.label}</div>
                ))}
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
