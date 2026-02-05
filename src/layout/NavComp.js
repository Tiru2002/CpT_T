import React from 'react';
import { Link } from 'react-router-dom';

const NavComp = () => {
    return (
        <div>
            {/* <h2>This is Nav Component</h2> */}
            <Link to="myimages" className='btn btn-primary btn-sm'>MyImages</Link>{" "}
            <Link to="mycss" className='btn btn-primary btn-sm'>CssComp</Link>{" "}
            <Link to="hooks" className='btn btn-primary btn-sm'>Hooks</Link>{" "}
            <Link to="virtualdom" className='btn btn-primary btn-sm'>VirtualDOM</Link>{" "}
            <Link to="formval" className='btn btn-primary btn-sm'>Form</Link>{" "}
        </div>
    )
}

export default NavComp
