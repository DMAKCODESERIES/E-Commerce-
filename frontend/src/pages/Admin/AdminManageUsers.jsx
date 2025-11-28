import axios from "axios";
import { deleteCustomer, getAllCustomers } from "../../api/services/authApi";
import { useEffect, useState } from "react";
import { redirect, useNavigate } from "react-router-dom";

const AdminManageUsers = () => {
  const [allCustomers, setAllCustomers] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await getAllCustomers();
        setAllCustomers(res.data);
        console.log("all customers",allCustomers)
      } catch (err) {
        console.error("Error while getting customer list:", err);
      }
    };

    fetchCustomers();
  }, []);
  ///Delete a Customer
  const handleDelete = async (id) => {
    console.log("id------", id);
    try {
      const res=await deleteCustomer(id);
      alert("User deleted successfully");
       setAllCustomers((prev) => prev.filter((customer) => customer.id !== id));
    } catch (error) {
      alert("user not deleted", error);
      console.log("error----------", error);
    }
  };
    ///Update a Customer
  const handleUpdate = (id) => {
    try {
      navigate(`/admin/update/${id}`);
    } catch (error) {
      console.log("error----------", error);
    }
  };
  return (
    <div className="m-4 p-6 d-flex flex-column">
      <h1>Manage Customers</h1>
      {allCustomers.length>0 ? (
        <div>
          <div className="d-flex justify-content-between p-4 ">
            <p className="fs-1">Here is the list of all customers.</p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/admin')}
            >
              Back
            </button>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {allCustomers.map((customer, i) => (
                <tr key={i}>
                  <th scope="row">{i + 1}</th>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td className="gap-4 d-flex">
                    <button
                      onClick={() => handleUpdate(customer.id)}
                      type="button"
                      className="btn btn-success"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(customer.id)}
                      type="button"
                      className="btn btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div>

        <p>No customer Found</p>
         <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/admin')}
            >
              Back
            </button>
            </div>
      )}
    </div>
  );
};

export default AdminManageUsers;
