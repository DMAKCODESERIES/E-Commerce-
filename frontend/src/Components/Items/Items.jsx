import { Link } from "react-router-dom";
import "./Item.css";

export const Items = (props) => {
  return (
    <div className="item">
      <Link to={`/product/${props.id}`}>
        <img
          src={`http://127.0.0.1:8000/storage/${props.image}`}
          alt="image"
          onClick={window.scrollTo(0, 0)}
        />
      </Link>
      <p>{props.name}</p>
      <div className="item-prices">
        <div className="item-price-new">${props.new_price}</div>
        <div className="item-price-old">$ {props.old_price}</div>
      </div>
    </div>
  );
};
