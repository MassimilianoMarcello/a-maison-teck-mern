import { useState } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';

const UpdateUserRole = ({ userId, currentRole, onRoleChange }) => {
    const [role, setRole] = useState(currentRole);
    const [message, setMessage] = useState('');
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5004/api';

    const handleRoleChange = async () => {
        try {
            const response = await axios.put(
                `${apiUrl}/users/${userId}/role`,
                { role },
                { withCredentials: true }
            );
            setMessage(`Updated to ${response.data.role}`);
            onRoleChange(userId, response.data.role);
        } catch (error) {
            setMessage(error.response?.data?.message || 'Error updating role');
        }
    };

    return (
        <div className="update-role">
            <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
            </select>
            <button onClick={handleRoleChange}>Save</button>
            {message && <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', margin: 0 }}>{message}</p>}
        </div>
    );
};

UpdateUserRole.propTypes = {
    userId: PropTypes.string.isRequired,
    currentRole: PropTypes.string.isRequired,
    onRoleChange: PropTypes.func.isRequired,
};

export default UpdateUserRole;

