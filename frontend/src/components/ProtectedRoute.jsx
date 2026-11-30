import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ allowedRoles }) => {

    const { isLoggedIn, user, isInitialized } = useSelector(
        (state) => state.auth
    );

    // Wait until authentication check is complete
    if (!isInitialized) {
        return <div>Checking authentication...</div>;
    }

    // Redirect users who are not logged in
    if (!isLoggedIn || !user) {
        return <Navigate to="/login" replace />;
    }

    // Check user's role
    if (!allowedRoles.includes(user.role)) {
        const dashboard = {
            admin: "/admin",
            employer: "/employer",
            jobseeker: "/job-seeker",
            "job-seeker": "/job-seeker"
        };

        return (
            <Navigate
                to={dashboard[user.role] || "/unauthorized"}
                replace
            />
        );
    }

    // Allow authorized users
    return <Outlet />;
};

export default ProtectedRoute;