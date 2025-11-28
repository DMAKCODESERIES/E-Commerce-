import "./RelatedProducts.css";
import {Items} from '../../Components/Items/Items'
import { useSelector } from "react-redux";
export const RelatedProducts = () => {
    const all_productes = useSelector((state) => state.products.list);
  return (
    <div className="relatedproducts">
      <h1>Related Products</h1>
      <hr />
      <div className="relatedproducts-item">
        {all_productes.map((item, i) => {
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
        })
        .sort(() => Math.random() - 0.5)
        .slice(0, 4)}
      </div>
    </div>
  );
};
