import React from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { BreadCrum } from "../Components/BreadCrums/BreadCrum";
import { ProductDisplay } from "../Components/ProductDisplay/ProductDisplay";
import { DescriptionBox } from "../Components/DescriptionBox/DescriptionBox";
import { RelatedProducts } from "../Components/RelatedProducts/RelatedProducts";


export const Product = () => {
  const all_products = useSelector((state) => state.products.list);
  
  const { productId } = useParams();
  const product = all_products.find((e) => e.id === Number(productId));
  
  

  return (
    <div className="product">
      <BreadCrum product={product} />
      <ProductDisplay product={product} />
      <DescriptionBox product={product}/>
      <RelatedProducts />
    </div>
  );
};
