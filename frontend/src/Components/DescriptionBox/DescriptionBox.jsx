import "./DescriptionBox.css";

export const DescriptionBox = (props) => {
  const {product}=props

  return (
    <div className="descriptionbox">
      <div className="discriptionbox-navigator">
        <div className="discriptionbox-nav-box">Description</div>
        <div className="discriptionbox-nav-box fade">Reviews(122)</div>
      </div>
      <div className="discriptionbox-description">
        <p>
         {product.description}
        </p>
        <p>
           {product.description}
        </p>
      </div>
    </div>
  );
};
