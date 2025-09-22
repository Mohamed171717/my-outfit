import React from "react";
import { Link } from "react-router-dom";

const NotFound: React.FC = () => {

    return (
        <div className="flex flex-col items-center justify-center h-screen text-center">
            <h1 className="text-6xl font-bold text-gray-800">404</h1>
            <p className="text-xl text-gray-600 mt-4">Oops! The page you're looking for doesn't exist.</p>
            <Link to='/'><button className="mt-6 text-gray-200 cursor-pointer rounded bg-gray-600 px-6 py-3 text-lg"> Go Back Home </button></Link>
        </div>
    );
};

export default NotFound;