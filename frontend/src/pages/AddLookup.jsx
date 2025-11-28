import axios from "axios";
import { useState } from "react";

export const AddLookup = () => {
  const [FormData, setFormData] = useState({
    title: "",
    label: "",
  });
  const handleFormData = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async(e) => {
   e.preventDefault();

    try {
      const res = await axios.post('http://127.0.0.1:8000/api/addLookup',FormData)
      console.log('res',res.data)
    } catch (error) {
      console.log("error ", error);
    }
  };
  return (
    <div className="m-5 ">
      <form className=" m-5 d-flex gap-5" onSubmit={handleSubmit}>
        <div className="form-group">
          <label for="exampleInputEmail1">Title</label>
          <input
            type="text"
            className="form-control"
            name="title"
            onChange={handleFormData}
            aria-describedby="emailHelp"
          />
        </div>
        <div className="form-group">
          <label for="exampleInputPassword1">Label</label>
          <input
            type="text"
            className="form-control"
            name="label"
            onChange={handleFormData}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
};
