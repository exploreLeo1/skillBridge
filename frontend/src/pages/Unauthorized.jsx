import { Link } from "react-router-dom";

const Unauthorized = () => {

    return (
        <div className="container text-center my-5">

            <h1 className="text-danger">403 - Access Denied</h1>

            <h3>Unauthorized Access</h3>

            <p>
                You do not have permission to access this page.
            </p>

            <Link to="/" className="btn btn-primary">
                Return Home
            </Link>

        </div>
    );
};

export default Unauthorized;