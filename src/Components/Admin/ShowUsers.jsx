import React, { useEffect } from "react";
import { Table, Button, Badge } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, toogleStatusApi } from "../../Redux/Slice/UserSlice";

const ShowUsers = () => {
  const dispatch = useDispatch();
const users = useSelector((state) => state.users.users.data);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

const toggleStatus = async(id, currentStatus) => {
  const data = { driverStatus: !currentStatus };
  await dispatch(toogleStatusApi({ id, data }));
    await dispatch(fetchUsers());

};


  return (
    <div className="container mt-5">
      <div
        className="mb-4 border-0 mybg text-white"
        style={{ borderRadius: "12px", padding: "1.2rem", height: "80px" }}
      >
        <h2 className="mb-4">User Management</h2>
      </div>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Full Name</th>
            <th>Username</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center">
                No users available.
              </td>
            </tr>
          ) : (
            users?.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>{user?.firstname} {user?.lastname}</td>
                <td>{user?.username}</td>
                <td>{user?.phone}</td>
                <td>{user?.role?.roleName}</td>

              <td>  <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => toggleStatus(user?._id, user?.driverStatus)}
                >
                  {user.driverStatus ? "Active" : "Inactive"}
                </Button></td>


              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default ShowUsers;
