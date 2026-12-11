import { Link } from "react-router-dom";
import { Edit, LogOut } from 'lucide-react';

type ProfileDropDowntype = {
    onClose: () => void;
    onLogout: () => void;
}

const ProfileDropDown = ({ onClose, onLogout } : ProfileDropDowntype) => {
    return (
        <div className="menu absolute right-0 top-full z-50 mt-2 w-48">
            <Link to="/profile" className="menu-item" onClick={onClose}>
                <Edit className="size-5 text-green-800" aria-hidden="true" />
                Edit Profile
            </Link>
            <button type="button" className="menu-item" onClick={onLogout}>
                <LogOut className="size-5 text-green-800" aria-hidden="true" />
                Log Out
            </button>
        </div>
    )
}

export default ProfileDropDown;
