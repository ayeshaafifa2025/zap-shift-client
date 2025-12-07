import React from 'react';
import useAuth from '../context/hooks/useAuth';
import useRole from '../context/hooks/useRole';
import Loading from '../pages/Loading';
import Forbidden from '../pages/Forbidden';


const RiderRoute = ({ children }) => {
    const { loading, user } = useAuth();
    const { role, roleLoading } = useRole()

    if (loading || !user || roleLoading) {
        return <Loading></Loading>
    }

    if (role !== 'rider') {
        return <Forbidden></Forbidden>
    }

    return children;
};

export default RiderRoute;