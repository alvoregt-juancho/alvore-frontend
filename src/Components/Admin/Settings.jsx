import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCompanies, createCompany, deleteCompany } from "../../Redux/Slice/CompaniesSlice";
import VehicleSetting from "./VehicleSetting";

const Settings = () => {
  const dispatch = useDispatch();
  const { companies } = useSelector((state) => state.companies);

  const [companyName, setCompanyName] = useState("");
  const [companyError, setCompanyError] = useState("");

  useEffect(() => {
    dispatch(fetchCompanies());
  }, [dispatch]);

  const handleAddCompany = () => {
    if (!companyName.trim()) {
      setCompanyError("Company name is required!");
      return;
    }

    dispatch(createCompany({ companyName: companyName }))
      .unwrap()
      .then(() => {
        setCompanyName("");
        setCompanyError("");
      })
      .catch((err) => console.error("Error adding company:", err));
  };

  const handleDeleteCompany = (companyId) => {
    dispatch(deleteCompany(companyId));
  };

  return (
    <div className="admin-panel container py-4">
      <div className="admin-header d-flex justify-content-between align-items-center rounded text-white p-3 mb-4 ">
        <div>
          <h5 className="fw-bold mb-1">🌟 ADMINISTRATION PANEL</h5>
          <small>Manage system settings and insurance companies here.</small>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="fw-bold mb-3">Insurance Companies</h5>

          <div className="d-flex align-items-center gap-2 mb-3">
            <input
              type="text"
              className="form-control rounded-pill shadow-sm"
              placeholder="Enter company name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
            <button className="btn btn-primary btn-sm" onClick={handleAddCompany}>
              Add
            </button>
          </div>

          {companyError && <div className="text-danger mb-2">{companyError}</div>}

          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Created At</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {companies?.map((company) => (
                <tr key={company._id}>
                  <td>{company.companyName}</td>
                  <td>{new Date(company.createdAt).toLocaleString()}</td>
                  <td>
                    <span
                      className="text-danger"
                      role="button"
                      onClick={() => handleDeleteCompany(company._id)}
                    >
                      Delete
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <VehicleSetting />
    </div>
  );
};

export default Settings;
