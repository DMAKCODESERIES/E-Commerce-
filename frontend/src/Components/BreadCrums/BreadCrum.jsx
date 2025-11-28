import "./BreadCrum.css";
import arrow_icon from "../../Components/Assets/breadcrum_arrow.png";
export const BreadCrum = (props) => {
  const { product } = props;
  console.log("props.......", props);
  return (
    <div className="breadcrum">
      HOME <img src={arrow_icon} alt="arrow icon" /> SHOP{" "}
      <img src={arrow_icon} alt="arrow icon" /> {product.category.label}{" "}
      <img src={arrow_icon} alt="arrow icon" /> {product.name}
    </div>
  );
};
