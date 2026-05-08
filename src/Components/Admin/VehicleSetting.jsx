import  { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories, addCategory, removeCategory} from "../../Redux/Slice/CategoriesSlice";

const VehicleSetting = () => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.categories);

  const [categoryName, setCategoryName] = useState("");
  const [categoryError, setCategoryError] = useState("");

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleAddCategory = () => {
    if (!categoryName.trim()) {
      setCategoryError("Category name is required!");
      return;
    }
    dispatch(addCategory(categoryName));
    setCategoryName("");
    setCategoryError("");
  };

  const handleDeleteCategory = (id) => {
    dispatch(removeCategory(id));
  };

  return (
    <div className="admin-panel container py-4">
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="fw-bold mb-3">Vehicle Categories Management</h5>

          <div className="d-flex align-items-center gap-2 mb-3">
            <input
              type="text"
              className="form-control rounded-pill shadow-sm"
              placeholder="Enter category name"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
            />
            <button
              className="btn btn-primary btn-sm"
              onClick={handleAddCategory}
            >
              Add Category
            </button>
          </div>

          {categoryError && (
            <div className="text-danger mb-2">{categoryError}</div>
          )}
        
          <table className="table">
            <thead>
              <tr>
                <th>Category Name</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories?.map((category) => (
                <tr key={category._id}>
                  <td>{category?.categoryname}</td>
                  <td>{new Date(category.createdAt).toLocaleDateString()}</td>
                  <td>
                    <span
                      className="text-danger"
                      role="button"
                      onClick={() => handleDeleteCategory(category._id)}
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
    </div>
  );
};

export default VehicleSetting;
