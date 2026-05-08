
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllChecklists } from "../../Redux/Slice/CheckListSlice";
import { Table, Spinner, Alert } from "react-bootstrap";

const ChecklistList = () => {
    const dispatch = useDispatch();
    const { checklists, loading, error } = useSelector((state) => state.checklist);
    console.log("Checklists:", checklists);
    useEffect(() => {
        dispatch(fetchAllChecklists());
    }, [dispatch]);

    return (
        <div className="mt-4">
            <h5 className="fw-bold mb-3">All Checklists</h5>

            {loading && <Spinner animation="border" />}
            {error && <Alert variant="danger">{error}</Alert>}

            {!loading && !error && (
                <Table className="table table-bordered table-striped table-hover text-center">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Checklist Title</th>
                            <th>Unit Categories</th>
                            <th>Branches</th>
                            <th>Reporting Start Time</th>
                            <th>Reporting End Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {checklists?.data?.map((checklist, idx) => (
                            <tr key={checklist._id}>
                                <td>{idx + 1}</td>
                                <td>{checklist.title}</td>
                                <td>{checklist.units?.map(u => u.unitNumber).join(", ") || '0'}</td>
                                <td>{checklist.branches?.map(b => b.branchName).join(", ") || '0'}</td>
                                <td>{checklist.reportingStartTime || '--:-- --'}</td>
                                <td>{checklist.reportingEndTime || '--:-- --'}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </div>
    );
};

export default ChecklistList;
