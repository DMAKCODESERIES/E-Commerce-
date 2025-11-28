import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import product_31 from "../../Components/Assets/product_31.png";
import { setProducts } from "../../feaures/productsSlice";
import { useDispatch } from "react-redux";
import { deleteProduct, getAllProducts } from "../../api/services/authApi";

export const AdminManageProducts = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [products, setProductsList] = useState([]);
  //fetch products
 const fetchProducts = async () => {
  const res = await getAllProducts();
  console.log("products", res.data);
  dispatch(setProducts(res.data.products));
  setProductsList(res.data.products);
};

useEffect(() => {
  fetchProducts();
}, []);

  /////update a product
  const handleUpdate = (id) => {
    navigate(`/admin/updateProduct/${id}`)
  };
  ///delete aproduct
  const handleDelete =async(id) =>{
      try {
        const res=await deleteProduct(id)
        console.log('res',res)

         dispatch(setProducts(products.filter((p) => p.id !== id)));


         setProductsList(products.filter((p) => p.id !== id));

      } catch (error) {
        console.log(error)
      }
  };

  return (
    <div className="m-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fw-bold">Manage Products</h1>
        <Link
          type="button"
          className="btn btn-success btn-lg"
          to="/admin/addProducts"
        >
          + Add Product
        </Link>
      </div>

      <p className="fs-5 text-muted mb-4">
        Here is the list of all products in your store. You can edit or remove
        them.
      </p>

      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Image</th>
            <th>New Price</th>
            <th>Old Price</th>
            <th>Tags</th>
            <th>Size</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, i) => (
            <tr key={product.id}>
              <th>{i + 1}</th>
              <td>{product.productName}</td>
              <td>{product.category.label}</td>
              <td>
                <img
                  src={`http://127.0.0.1:8000/storage/${product.imageUrl}`}
                  alt={product.productName}
                  className="img-fluid rounded"
                  style={{
                    width: "40px",
                    height: "30px",
                    objectFit: "cover",
                  }}
                />
              </td>
              <td>${product.new_price}</td>
              <td>${product.old_price}</td>
              <td>
                {product.tags?.length > 0
                  ? product.tags.map((tag) => tag.label).join(", ")
                  : "-"}
              </td>
              <td>
                {Array.isArray(product.sizes)
                  ? product.sizes.join(", ")
                  : JSON.parse(product.sizes).join(", ")}
              </td>
              <td>{product.stock}</td>
              <td className="d-flex gap-2">
                <button className="btn btn-primary btn-sm" onClick={()=>handleUpdate(product.id)}>Edit</button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(product.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        type="button"
        className="btn btn-secondary mt-3"
        onClick={() => navigate("/admin")}
      >
        Back
      </button>
    </div>
  );
};
