import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { authActions } from "../store/auth";

const LogoutButton = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const backendLink = useSelector(
        (state) => state.prod.link
    );

    const [loading, setLoading] = useState(false);

    const handleLogout = async () => {

        if (loading) return;

        setLoading(true);

        try {

            // Call backend logout endpoint
            const response = await axios.post(
                `${backendLink}/api/v1/auth/logout`,
                {},
                {
                    withCredentials: true
                }
            );

            // Clear authentication information in Redux
            dispatch(authActions.logout());

            // Display success message
            toast.success(response.data.message);

            // Redirect to login page
            navigate("/login", {
                replace: true
            });

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Logout failed. Please try again."
            );

        } finally {

            setLoading(false);

        }
    };

    return (
        <button
            type="button"
            className="btn btn-danger"
            onClick={handleLogout}
            disabled={loading}
        >
            {loading ? "Logging out..." : "Logout"}
        </button>
    );
};

export default LogoutButton;