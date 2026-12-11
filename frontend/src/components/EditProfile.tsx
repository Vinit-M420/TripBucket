import { useState, useEffect } from "react";
import { TextField, PasswordField, PASSWORD_HINT } from "./ui/fields";
import BackLink from "./ui/BackLink";
import Message from "./ui/Message";
import PageLoader from "./ui/PageLoader";

const API_BASE = import.meta.env.VITE_API_URL;

const EditProfile = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [hidePassword, setHidePassword] = useState(true);
    const [loading, setLoading] = useState(true);
    const [updateMessage, setUpdateMessage] = useState("");
    const [error, setError] = useState("");

    // Fetch current user data
    useEffect(() => {
        async function fetchUser() {
            try {
                const response = await fetch(`${API_BASE}/api/v1/user/get`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `${localStorage.getItem("token")}`,
                    },
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch user");
                }

                const userdata = await response.json();
                setFirstName(userdata.response.firstName || "");
                setLastName(userdata.response.lastName || "");
                setEmail(userdata.response.email || "");
                setLoading(false);
            } catch (err) {
                console.error("Error fetching user:", err);
                setError("Failed to load profile");
                setLoading(false);
            }
        }

        fetchUser();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setUpdateMessage("");
        setError("");

        try {
            const body: { firstName: string; lastName: string; email: string; password?: string } = { firstName, lastName, email };
            
            // Only include password if user entered one
            if (password) {
                body.password = password;
            }

            const response = await fetch(`${API_BASE}/api/v1/user/update`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `${localStorage.getItem("token")}`,
                },
                body: JSON.stringify(body),
            });

            if (!response.ok) {
                throw new Error("Failed to update profile");
            }

            const data = await response.json();
            setUpdateMessage(data.message || "Profile updated successfully!");
            // setPassword(""); 
            
            // Clear success message after 3 seconds
            setTimeout(() => setUpdateMessage(""), 3000);
        } catch (err) {
            console.error("Error updating profile:", err);
            setError("Failed to update profile. Please try again.");
        }
    };

    if (loading) return <PageLoader label="Loading your profile…" />;

    return (
        <div className="page">
            <div className="mb-8 flex items-center gap-4">
                <BackLink to="/trips" label="Back to your trips" />
                <p className="text-xl font-semibold text-green-800 md:text-2xl">Back to Trips</p>
            </div>

            <div className="mx-auto max-w-lg rounded-2xl border border-green-800 bg-white p-6 shadow-sm sm:p-10">
                <div className="mb-6 text-center">
                    <h1 className="text-3xl font-semibold text-green-950">Edit Profile</h1>
                    <p className="mt-1 text-green-800">Update your information</p>
                </div>

                <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <TextField label="First Name" type="text" name="firstName" autoComplete="given-name"
                            value={firstName} required onChange={(e) => setFirstName(e.target.value)} />
                        <TextField label="Last Name" type="text" name="lastName" autoComplete="family-name"
                            value={lastName} onChange={(e) => setLastName(e.target.value)} />
                    </div>
                    <TextField label="Email" type="email" name="email" autoComplete="email" spellCheck={false}
                        value={email} required onChange={(e) => setEmail(e.target.value)} />
                    <PasswordField label="New Password (optional)" name="password" autoComplete="new-password"
                        hint={password ? PASSWORD_HINT : "Leave blank to keep your current password."}
                        value={password} hidden={hidePassword} onToggle={() => setHidePassword(!hidePassword)}
                        onChange={(e) => setPassword(e.target.value)} />

                    {updateMessage && <Message tone="success">{updateMessage}</Message>}
                    {error && <Message tone="error">{error}</Message>}

                    <button type="submit" className="btn btn-primary mt-1 w-full">Update Profile</button>
                </form>
            </div>
        </div>
    );
};

export default EditProfile;
