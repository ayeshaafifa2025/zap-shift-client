import React from 'react';
import useAuth from '../context/hooks/useAuth';
import useRole from '../context/hooks/useRole';
import Loading from '../pages/Loading';
import Forbidden from '../pages/Forbidden';



const AdminRoute = ({ children }) => {
    const { loading } = useAuth();
    const { role, roleLoading } = useRole()

    if (loading || roleLoading) {
        return <Loading></Loading>
    }

    if (role !== 'admin') {
        return <Forbidden></Forbidden>
    }

    return children;
};

export default AdminRoute;