import { useEffect, useState } from "react";
import {
  addProduct,
  getAllCategories,
  getAllTags,
} from "../../api/services/authApi";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setProducts } from "../../feaures/productsSlice";

export const Add_Products = () => {
  const navigate = useNavigate();
  const dispatch=useDispatch()
  const size = ["S", "M", "L", "Xl", "XXL"];
  const [errors, setErrors] = useState({});
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [FormData, setFormData] = useState({
    productName: "",
    old_price: "",
    new_price: "",
    description: "",
    stock: "",
    size: [],
    category_id: "",
    tag_id: [],
    image: null,
  });

  /////Form Handler
  const handleFormData = (e) => {
    const { name, value, checked, files } = e.target;
    if (name === "image") {
      setFormData((prev) => ({
        ...prev,
        image: files[0],
      }));
      return;
    } else if (name === "tag_id") {
      setFormData((prev) => ({
        ...prev,
        tag_id: checked
          ? [...prev.tag_id, value]
          : prev.tag_id.filter((id) => id !== value),
      }));
      return;
    } else if (name === "size") {
      setFormData((prev) => ({
        ...prev,
        size: checked
          ? [...prev.size, value]
          : prev.size.filter((id) => id !== value),
      }));
      return;
    }
    // For all other inputs
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  ///get categories list
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesList = await getAllCategories();
        const tagsList = await getAllTags();
        setTags(tagsList.data.tags);
        setCategories(categoriesList.data.categories);
      } catch (error) {
        console.log("error", error);
      }
    };
    fetchCategories();
  }, []);
  ///Api Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64Image = reader.result.split(",")[1];
        const payload = {
          ...FormData,
          image: base64Image,
        };
        console.log("request:", payload);
        const res = await addProduct(payload);
        dispatch(setProducts(res.data.product))
        console.log("response", res.data.product);
        setErrors({});
         navigate("/admin/adminmanageProducts");
      };
      reader.readAsDataURL(FormData.image);
    } catch (error) {
      if (error.response && error.response.status === 422) {
        setErrors(error.response.data.errors);
      } else {
        console.log("Other Error:", error);
      }
    }
  };
  return (
    <div className="m-5 h-100vh">
      <h1 className="font-bold mb-3">Add Product</h1>
      <form className="d-flex flex-column gap-4" onSubmit={handleSubmit}>
        {/* /////product name */}
        <div className="form-group">
          <label for="exampleInputEmail1">Product Name</label>
          <input
            type="text"
            name="productName"
            onChange={handleFormData}
            className="form-control"
            aria-describedby="emailHelp"
          />
          {errors ? <p className="text-danger">{errors.productName}</p> : ""}
        </div>
        {/* Price */}
        <div className="d-flex justify-content-around">
          <div className="form-group">
            <label for="exampleInputPassword1">Old Price</label>
            <input
              type="text"
              className="form-control"
              name="old_price"
              onChange={handleFormData}
            />
            {errors ? <p className="text-danger">{errors.old_price}</p> : ""}
          </div>
          <div className="form-group">
            <label for="exampleInputPassword1">New Price</label>
            <input
              type="text"
              className="form-control"
              name="new_price"
              onChange={handleFormData}
            />
            {errors ? <p className="text-danger">{errors.new_price}</p> : ""}
          </div>
        </div>
        {/* Description */}
        <div className="form-group">
          <label for="exampleInputPassword1">Decription</label>
          <input
            type="text"
            className="form-control"
            name="description"
            onChange={handleFormData}
          />
          {errors ? <p className="text-danger">{errors.description}</p> : ""}
        </div>
        {/* Stock */}
        <div className="form-group">
          <label for="exampleInputPassword1">Stock</label>
          <input
            type="text"
            className="form-control"
            name="stock"
            onChange={handleFormData}
          />
          {errors ? <p className="text-danger">{errors.stock}</p> : ""}
        </div>
        {/* category */}
        <select
          className="form-select"
          name="category_id"
          value={FormData.category_id}
          onChange={(e) =>
            setFormData({ ...FormData, category_id: e.target.value })
          }
        >
          <option value="">Select a category</option>
          {categories && categories.length > 0 ? (
            categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))
          ) : (
            <option value="">No categories found</option>
          )}
        </select>

        {/* Tags */}
        <div>
          <label>Tags</label>
          {tags && tags.length > 0 ? (
            tags.map((tag) => (
              <div className="d-flex align-items-center">
                <input
                  key={tag.id}
                  type="checkbox"
                  name="tag_id"
                  value={tag.id}
                  checked={FormData.tag_id.includes(String(tag.id))}
                  onChange={handleFormData}
                />
                {tag.label}
              </div>
            ))
          ) : (
            <option value="">No tags found</option>
          )}
        </div>
        {/* Size */}
        <div>
          <label>Select sizes</label>
          {size && size.length > 0 ? (
            size.map((size) => (
              <div className="d-flex align-items-center gap-2">
                <input
                  key={size.id}
                  type="checkbox"
                  name="size"
                  value={size}
                  checked={FormData.size.includes(size)}
                  onChange={handleFormData}
                />
                {size.toUpperCase()}
              </div>
            ))
          ) : (
            <option value="">No tags found</option>
          )}
        </div>
        {/* Image */}
        <div>
          <label>Upload Image</label>
          <input
            className="form-control rounded-pill"
            type="file"
            name="image"
            accept="image/*"
            onChange={handleFormData}
          />
          {FormData.image && (
            <div className="mt-3">
              <p className="fw-semibold">Preview:</p>
              <img
                src={URL.createObjectURL(FormData.image)}
                alt="Preview"
                className="rounded shadow"
                style={{
                  width: "120px",
                  height: "100px",
                  objectFit: "cover",
                }}
              />
            </div>
          )}
        </div>

        {/* Submit */}
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
      <button
        type="submit"
        className="btn btn-dark mt-3"
        onClick={() => navigate("/admin/adminmanageProducts")}
      >
        Back
      </button>
    </div>
  );
};
