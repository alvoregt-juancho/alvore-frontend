import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCompanies } from "../../Redux/Slice/CompaniesSlice";
import { fetchCategories } from "../../Redux/Slice/CategoriesSlice";
import { fetchBranches } from "../../Redux/Slice/branchSlice";
import { createUnit, deleteUnit, fetchUnits, updateUnit } from "../../Redux/Slice/UnitSlice";

const Units = () => {
  const dispatch = useDispatch();
  const { companies } = useSelector((state) => state.companies);
  const { categories } = useSelector((state) => state.categories);
  const { branches } = useSelector((state) => state.branches);
  const { units } = useSelector((state) => state.units);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editId, setEditId] = useState(null);


  const [showTable, setShowTable] = useState(false);

  const years = [];
  for (let y = 2007; y <= 2025; y++) {
    years.push(y);
  }

  const [formData, setFormData] = useState({
    unitNumber: "",
    plate: "",
    brand: "",
    model: "",
    color: "",
    year: "",
    insuranceCompany: "",
    branchCode: "",
    category: "",
    vehicleCardUpload: null,
    insuranceUpload: null,
  });

  useEffect(() => {
    dispatch(fetchCompanies());
    dispatch(fetchCategories());
    dispatch(fetchBranches());
    dispatch(fetchUnits())
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData((prev) => ({ ...prev, [name]: files[0] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const unitData = new FormData();
    for (const key in formData) {
      unitData.append(key, formData[key]);
    }

    if (isEditMode) {
      dispatch(updateUnit({ id: editId, formData: unitData }));
    } else {
      dispatch(createUnit(unitData));
    }

    // Reset form
    setFormData({
      unitNumber: "",
      plate: "",
      brand: "",
      model: "",
      color: "",
      year: "",
      insuranceCompany: "",
      branchCode: "",
      category: "",
      vehicleCardUpload: null,
      insuranceUpload: null,
    });
    console.log("formData", formData);

    setIsEditMode(false);
    setEditId(null);
  };


  // delete function
  const HandleDelete = (id) => {
    dispatch(deleteUnit(id))
  }
  return (
    <div className="container-fluid p-4">
      <div className="mybg text-white rounded d-flex justify-content-between align-items-center p-4 mb-4">
        <div>
          <h5 className="fw-bold mb-2">🌟 ADMINISTRATION PANEL</h5>
          <p className="mb-0">
            Designed For Administrators Or Management Users Who Require
            Comprehensive Access To Monitor, Manage And Control Various Aspects
            Of The System.
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          {[
            { label: "Economic Number", name: "unitNumber", type: "text", placeholder: "Enter economic number" },
            { label: "Plate", name: "plate", type: "text", placeholder: "Enter plate" },
            { label: "Brand", name: "brand", type: "text", placeholder: "Enter brand" },
            { label: "Model", name: "model", type: "text", placeholder: "Enter model" },
            { label: "Color", name: "color", type: "text", placeholder: "Enter color" },
          ].map((input, i) => (
            <div className="col-md-6" key={i}>
              <label className="form-label fw-semibold">* {input.label}</label>
              <input
                type={input.type}
                name={input.name}
                className="form-control"
                placeholder={input.placeholder}
                required
                value={formData[input.name]}
                onChange={handleChange}
              />
            </div>
          ))}

          {/* Year */}
          <div className="col-md-6">
            <label className="form-label fw-semibold">* Year</label>
            <select
              name="year"
              className="form-select"
              required
              value={formData.year}
              onChange={handleChange}
            >
              <option value="">Select year</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          {/* Insurance Company */}
          <div className="col-md-6">
            <label className="form-label fw-semibold">* Insurance Company</label>
            <select
              name="insuranceCompany"
              className="form-select"
              required
              value={formData.insuranceCompany}
              onChange={handleChange}
            >
              <option value="">Select insurance company</option>
              {companies &&
                companies.map((company) => (
                  <option key={company._id} value={company.companyName}>
                    {company.companyName}
                  </option>
                ))}
            </select>
          </div>

          {/* Branch Code */}
          <div className="col-md-6">
            <label className="form-label fw-semibold">* Branch Code</label>
            <select
              name="branchCode"
              className="form-select"
              required
              value={formData.branchCode}
              onChange={handleChange}
            >
              <option value="">Select branch code</option>
              {branches &&
                branches.map((branch) => (
                  <option key={branch._id} value={branch.branchCode}>
                    {branch.branchCode}
                  </option>
                ))}
            </select>
          </div>

          {/* Category */}
          <div className="col-md-6">
            <label className="form-label fw-semibold">* Category</label>
            <select
              name="category"
              className="form-select"
              required
              value={formData.category}
              onChange={handleChange}
            >
              <option value="">Select category</option>
              {categories &&
                categories.map((cat) => (
                  <option key={cat._id} value={cat.categoryname}>
                    {cat.categoryname}
                  </option>
                ))}
            </select>
          </div>

          {/* Vehicle Card Upload */}
          <div className="col-md-6">
            <label className="form-label fw-semibold">Upload Vehicle Card</label>
            <input
              type="file"
              name="vehicleCardUpload"
              className="form-control"
              onChange={handleFileChange}
            />
          </div>

          {/* Insurance Upload */}
          <div className="col-md-6">
            <label className="form-label fw-semibold">Upload Insurance</label>
            <input
              type="file"
              name="insuranceUpload"
              className="form-control"
              onChange={handleFileChange}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 d-flex justify-content-end gap-3">
          <button
            type="button"
            className="btn btn-light border"
            onClick={() => {
              setFormData({
                unitNumber: "",
                plate: "",
                brand: "",
                model: "",
                color: "",
                year: "",
                insuranceCompany: "", 
                branchCode: "",
                category: "",
                vehicleCardUpload: null,
                insuranceUpload: null,
              });
              setIsEditMode(false);
              setEditId(null);
            }}
          >
            {isEditMode ? "Cancel Edit" : "Cancel"}
          </button>

          <button type="submit" className="btn btn-primary">
            {isEditMode ? "Update" : "Create"}
          </button>

        </div>

        {/* Toggle Table Button */}
        <div className="text-center mt-4">
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => setShowTable(!showTable)}
          >
            {showTable ? "Hide Units" : "Show Units"}
          </button>
        </div>
      </form>
      {/* Table */}
      {showTable && (
        <div className="mt-5 px-3 py-4 bg-white rounded shadow-sm">
          {/* Header + Search Bar */}
          <div className="row align-items-center mb-3">
            <div className="col ">
              <h5 className="fw-bold mb-0"> Unit List</h5>
            </div>
            <div className="col-auto">
              <div className="input-group">
                <input
                  type="text"
                  className="form-control form-control-sm"
                  placeholder="Search units"

                />
                <span className="input-group-text">
                  <i className="fas fa-search text-muted"></i>
                </span>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="table-responsive">
            <table className="table table-bordered table-striped table-hover align-middle text-center">
              <thead className="table-primary">
                <tr>
                  <th>Unit #</th>
                  <th>Plate</th>
                  <th>Brand</th>
                  <th>Model</th>
                  <th>Color</th>
                  <th>Year</th>
                  <th>Insurance Company</th>
                  <th>Branch Code</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {units?.map((v, i) => (
                  <tr key={i}>
                    <td>{v.unitNumber}</td>
                    <td>{v.plate}</td>
                    <td>{v.brand}</td>
                    <td>{v.model}</td>
                    <td>{v.color}</td>
                    <td>{v.year}</td>
                    <td>{v.insuranceCompany}</td>
                    <td>{v.branchCode}</td>
                    <td>{v.category}</td>
                    <td>
                      <div className="d-flex justify-content-center gap-2">
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => {
                            setFormData({
                              unitNumber: v.unitNumber,
                              plate: v.plate,
                              brand: v.brand,
                              model: v.model,
                              color: v.color,
                              year: v.year,
                              insuranceCompany: v.insuranceCompany,
                              branchCode: v.branchCode,
                              category: v.category,
                              vehicleCardUpload: null,
                              insuranceUpload: null,
                            });
                            setEditId(v._id);
                            setIsEditMode(true);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                        >
                          <i className="fas fa-edit me-1"></i>Edit
                        </button>

                        <button className="btn btn-sm btn-outline-danger" onClick={() => HandleDelete(v._id)}>
                          <i className="fas fa-trash-alt me-1"></i>Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="d-flex justify-content-end gap-2 mt-3">
            <button
              className="btn btn-outline-secondary btn-sm"

            >
              &laquo;
            </button>
            <span className="btn btn-outline-primary btn-sm disabled">
              Page
            </span>
            <button
              className="btn btn-outline-secondary btn-sm"

            >
              &raquo;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Units;
