import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const GuestRoute = () => {

    const { isLoggedIn, user, isInitialized } = useSelector(
        (state) => state.auth
    );

    // Wait for authentication check
    if (!isInitialized) {
        return <div>Checking authentication...</div>;
    }

    // Allow visitors who are not logged in
    if (!isLoggedIn || !user) {
        return <Outlet />;
    }

    // Redirect authenticated users to their dashboards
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
};

export default GuestRoute;