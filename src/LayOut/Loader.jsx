import "./loader.css";

import { HashLoader } from "react-spinners";

const Loader = () => {
  return (
    <div className="loader-container">
      <HashLoader color="#0F766E" size={80} />
    </div>
  );
};

export default Loader;
