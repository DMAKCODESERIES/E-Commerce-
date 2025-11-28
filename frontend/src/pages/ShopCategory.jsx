import { useSelector } from "react-redux";
import "./css/ShopCategory.css";
import dropdown_icon from ".././Components/Assets/dropdown_icon.png";
import { Items } from ".././Components/Items/Items";

export const ShopCategory = (props) => {
  const all_productes = useSelector((state) => state.products.list);

  return (
    <div className="shopcategory">
      <img src={props.banner} className="shopcategory-banner" />
      <div className="shopcategory-indexSort"></div>
      <div className="shopcategory-products d-flex flex gap-3 flex-wrap">
        {all_productes.map((item, i) => {
          if (props.category === item.category.label) {
            return (
              <Items
                key={i}
                id={item.id}
                name={item.name}
                image={item.imageUrl}
                new_price={item.new_price}
                old_price={item.old_price}
              />
            );
          } else {
            return null;
          }
        })}
      </div>
      <div className="shopcategory-loadmore">Explore More</div>
    </div>
  );
};
