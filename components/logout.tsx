import React from 'react';
import { useNavigate } from 'react-router-dom'; // Assuming you use React Router

const Logout = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        // 1. Clear user token/session data
        localStorage.removeItem('authToken'); 
        // 2. Clear application data (optional, but good for a fresh start for a new user)
        localStorage.clear(); 
        // 3. Redirect to login page
        navigate('/login'); 
    };
    
    // Trigger logout immediately when the page is accessed
    React.useEffect(() => {
        handleLogout();
    }, []);

    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2>Logging Out...</h2>
            <p>Please wait while we secure your session.</p>
        </div>
    );
};

export default Logout;