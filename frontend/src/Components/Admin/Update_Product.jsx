import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getAllCategories,
  getAllTags,
  getProduct,
  updateProduct,
} from "../../api/services/authApi";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../../feaures/productsSlice";

export const Update_Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { errors } = useSelector((state) => state.user);

  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);

  const [formData, setFormData] = useState({
    productName: "",
    old_price: "",
    new_price: "",
    description: "",
    stock: "",
    size: [],
    category_id: "",
    tag_id: [],
    image: null,
    old_image: "",
  });

  const sizeOptions = ["S", "M", "L", "XL", "XXL"];

  // Handle form input
  const handleFormData = (e) => {
    const { name, value, checked, files } = e.target;

    if (name === "image") {
      setFormData((prev) => ({ ...prev, image: files[0] }));
      return;
    }

    if (name === "tag_id") {
      setFormData((prev) => ({
        ...prev,
        tag_id: checked
          ? [...prev.tag_id, value]
          : prev.tag_id.filter((id) => id !== value),
      }));
      return;
    }

    if (name === "size") {
      setFormData((prev) => ({
        ...prev,
        size: checked
          ? [...prev.size, value]
          : prev.size.filter((s) => s !== value),
      }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Load categories & tags
  useEffect(() => {
    const loadData = async () => {
      try {
        const categoriesList = await getAllCategories();
        const tagsList = await getAllTags();
        setCategories(categoriesList.data.categories);
        setTags(tagsList.data.tags);
      } catch (error) {
        console.log("Error loading categories/tags:", error);
      }
    };
    loadData();
  }, []);

  // Load product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProduct(id);
        const prod = res.data.products;

        setFormData({
          productName: prod.productName,
          old_price: prod.old_price,
          new_price: prod.new_price,
          description: prod.description,
          stock: prod.stock,
          size: prod.sizes ? prod.sizes : [],
          category_id: prod.category_id,
          tag_id: prod.tags ? prod.tags.map((t) => String(t.id)) : [],
          image: null,
          old_image: prod.imageUrl,
        });
      } catch (err) {
        console.log("Error fetching product:", err);
      }
    };
    fetchProduct();
  }, [id]);
  //////Image reader helper function
  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result.split(",")[1]);
      reader.onerror = (error) => reject(error);
    });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let payload = { ...formData };

      // Convert new image to base64 if present
      if (formData.image) {
        const base64 = await convertToBase64(formData.image);
        payload.image = base64;

        console.log("payload with image:", payload);
        const res = await updateProduct(id, payload);

        dispatch(setProducts(res.data.product));
        console.log("response", res.data.product);
        navigate("/admin/adminmanageProducts");
        return;
      } else {
        console.log("payload in request", payload);
        const res = await updateProduct(id, payload);
        console.log("response", res.data.product);
        navigate("/admin/adminmanageProducts");
        dispatch(setProducts(res.data.product));
      }
    } catch (err) {
      console.log("Error updating:", err);
    }
  };

  return (
    <div className="m-5 h-100vh">
      <h1 className="font-bold mb-3">Update Product</h1>

      <form className="d-flex flex-column gap-4" onSubmit={handleSubmit}>
        {/* Product Name */}
        <div>
          <label>Product Name</label>
          <input
            type="text"
            name="productName"
            className="form-control"
            value={formData.productName}
            onChange={handleFormData}
          />
          {errors?.productName && (
            <p className="text-danger">{errors.productName}</p>
          )}
        </div>

        {/* Prices */}
        <div className="d-flex justify-content-around">
          <div>
            <label>Old Price</label>
            <input
              type="text"
              name="old_price"
              className="form-control"
              value={formData.old_price}
              onChange={handleFormData}
            />
          </div>
          <div>
            <label>New Price</label>
            <input
              type="text"
              name="new_price"
              className="form-control"
              value={formData.new_price}
              onChange={handleFormData}
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label>Description</label>
          <input
            type="text"
            name="description"
            className="form-control"
            value={formData.description}
            onChange={handleFormData}
          />
        </div>

        {/* Stock */}
        <div>
          <label>Stock</label>
          <input
            type="text"
            name="stock"
            className="form-control"
            value={formData.stock}
            onChange={handleFormData}
          />
        </div>

        {/* Category */}
        <select
          className="form-select"
          name="category_id"
          value={formData.category_id}
          onChange={handleFormData}
        >
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>

        {/* Tags */}
        <div>
          <label>Tags</label>
          {tags.map((tag) => (
            <div key={tag.id} className="d-flex align-items-center gap-2">
              <input
                type="checkbox"
                name="tag_id"
                value={tag.id}
                checked={formData.tag_id.includes(String(tag.id))}
                onChange={handleFormData}
              />
              {tag.label}
            </div>
          ))}
        </div>

        {/* Sizes */}
        <div>
          <label>Sizes</label>
          {sizeOptions.map((s) => (
            <div key={s} className="d-flex align-items-center gap-2">
              <input
                type="checkbox"
                name="size"
                value={s}
                checked={formData.size.includes(s)}
                onChange={handleFormData}
              />
              {s}
            </div>
          ))}
        </div>

        {/* Image */}
        <div>
          <label>Upload Image</label>
          <input
            type="file"
            name="image"
            className="form-control rounded-pill"
            accept="image/*"
            onChange={handleFormData}
          />

          {formData.image ? (
            <img
              src={URL.createObjectURL(formData.image)}
              alt="Preview"
              style={{ width: "120px", height: "100px", objectFit: "cover" }}
              className="rounded shadow mt-2"
            />
          ) : (
            formData.old_image && (
              <img
                src={`http://127.0.0.1:8000/storage/${formData.old_image}`}
                alt="Old"
                style={{ width: "120px", height: "100px", objectFit: "cover" }}
                className="rounded shadow mt-2"
              />
            )
          )}
        </div>

        <button type="submit" className="btn btn-primary mt-3">
          Update Product
        </button>
      </form>

      <button
        type="button"
        className="btn btn-dark mt-3"
        onClick={() => navigate("/admin/adminmanageProducts")}
      >
        Back
      </button>
    </div>
  );
};
