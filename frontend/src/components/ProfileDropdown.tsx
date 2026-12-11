import { Link, useNavigate } from "react-router-dom";
import { Edit, LogOut } from 'lucide-react';

type ProfileDropDowntype = {
    onClose: () => void;
}

const ProfileDropDown = ({ onClose } : ProfileDropDowntype) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        window.dispatchEvent(new Event('storage'));
        onClose();
        navigate("/");
    };

    return (
        <div className="menu absolute right-0 top-full z-50 mt-2 w-48">
            <Link to="/profile" className="menu-item" onClick={onClose}>
                <Edit className="size-5 text-green-800" aria-hidden="true" />
                Edit Profile
            </Link>
            <button type="button" className="menu-item" onClick={handleLogout}>
                <LogOut className="size-5 text-green-800" aria-hidden="true" />
                Log Out
            </button>
        </div>
    )
}

export default ProfileDropDown;
