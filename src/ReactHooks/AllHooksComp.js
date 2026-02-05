import React from "react";
import { Link, Outlet } from "react-router-dom";

const AllHooksComp = () => {
  return (
    <div>
      {/* <h2>This is All Hooks component</h2>
            <Outlet/> */}
      <div className="card border-primary">
        <div className="card-header border-primary">
         <Link to="usestate" className="btn btn-success btn-sm" >useState</Link>{" "}
         <Link to="useeffect" className="btn btn-success btn-sm">useEffect</Link>{" "}
        </div>
        <div className="card-body border-primary">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AllHooksComp;
