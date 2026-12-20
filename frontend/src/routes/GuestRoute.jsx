import { Navigate, Outlet } from "react-router-dom";
import { getAuthToken, useAuth } from "../services/apiHooks/authHook";
import { roleRoutes } from "./roleRotes";

export default function GuestRoute() {

    const { data: user, isPending, isError, error } = useAuth();

    const token = getAuthToken();
    if (!token) {
        return <Outlet />;
    }
    if (isPending) {
        return <p>جاري التحميل...</p>;
    }

    if (isError) {
        if (error.response?.status === 401) {
            return <Outlet />;
        }

        return <p className="">تعذر التحقق من الجلسة</p>;
    }

    if (user) {
        return (
            <Navigate
                to={roleRoutes[user.role] || "/unauthorized"}
                replace
            />
        );
    }

    return <Outlet />;
}