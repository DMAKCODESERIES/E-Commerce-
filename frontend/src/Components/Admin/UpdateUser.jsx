import { useParams } from "react-router-dom";
import {
  getCustomerById,
  updateCustomerById,
} from "../../api/services/authApi";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const UpdateUser = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({ email: "", name: "" });
  const navigate=useNavigate()

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getCustomerById(id);
        const fetchedUser = res.data.user;
        setUser(fetchedUser);
        setFormData({
          name: fetchedUser.name,
          email: fetchedUser.email,
        });
      } catch (error) {
        console.log("Error while fetching customer by id:", error);
      }
    };

    fetchUser();
  }, [id]);

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      const updatedData = {
        name: formData.name,
        email: formData.email,
      };
      const res = await updateCustomerById(user.id, updatedData);
      console.log("user updated successfully", res.data);
      navigate('/admin/adminmanageUsers')
    } catch (error) {
      console.log("error while updating user", error);
    }
  };

  return (
    <div className="m-5">
      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => navigate('/admin')}
      >
        Back
      </button>

      <h1 className="mt-5">Update User</h1>

      {user && (
        <form onSubmit={handleUpdateUser}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Update
          </button>
        </form>
      )}
    </div>
  );
};

export default UpdateUser;
