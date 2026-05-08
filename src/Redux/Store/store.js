
import { configureStore } from '@reduxjs/toolkit'
import categoriesReducer from '../Slice/CategoriesSlice'
import companiesReducer from '../Slice/CompaniesSlice'
import branchSliceReducer from '../Slice/branchSlice'
import unitsReducer from '../Slice/UnitSlice'
import routesReducer from '../Slice/RouteSlice'
import userReducer from '../Slice/UserSlice'
import checkListReducer from "../Slice/CheckListSlice"
import PermissionReducer from "../Slice/Role&PermissionSlice"
import VehicleType from "../Slice/VehicleTypeSlice"
import VehicleDivision from '../Slice/VehicleDivisonSlice'
import Insurance from '../Slice/InsuranceSlice'
import Vehicle from '../Slice/VehicleSlice'
import Position from '../Slice/PositionSlice'
import Department from '../Slice/DepartmentSlice'
import Driver from '../Slice/DriverSlice'
import Dashbord from "../Slice/DashbaordSlice"
import Report from "../Slice/ReportSlice"

const store = configureStore({
  reducer: {
    categories:categoriesReducer,
    companies:companiesReducer,
    branches:branchSliceReducer,
    routes:routesReducer,
    users:userReducer,
    checklist:checkListReducer,
    roles:PermissionReducer,
    units :unitsReducer,
    vehicleTypes:VehicleType,
    vehicleDivisions: VehicleDivision,
    insurances: Insurance,
    vehicles: Vehicle,
    Position: Position,
    Department: Department,
    drivers: Driver,
    dashboard: Dashbord,
    report: Report,
  },
});

export default store;