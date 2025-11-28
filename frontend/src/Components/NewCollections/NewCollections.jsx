import "./NewCollections.css";
import { Items } from "../../Components/Items/Items";
import { useSelector } from "react-redux";

export const NewCollections = () => {
  const all_productes = useSelector((state) => state.products.list);
  return (
    <div className="newcollections">
      <h1>NEW COLLECTIONS</h1>
      <hr />
      <div className="collections">
        {all_productes
          .map((item, i) => {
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
          .slice(0, 8)}
      </div>
    </div>
  );
};
