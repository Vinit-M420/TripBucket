import { useNavigate, Link } from "react-router-dom";
import { useRef, useState } from "react";
import { Loader2 } from 'lucide-react';
import { useHidePassword } from "../store";
import { useReveal } from "../lib/useReveal";
import { TextField, PasswordField, PASSWORD_HINT } from "./ui/fields";
import Message from "./ui/Message";

const API_BASE = import.meta.env.VITE_API_URL; 


const Signup = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const {hidePassword, setHidePassword} = useHidePassword();
    const navigate = useNavigate(); 
    const signupRef = useRef<HTMLDivElement | null>(null);

    useReveal(signupRef);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try{
            const response = await fetch(`${API_BASE}/api/v1/user/signup`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 
                    firstName: name.split(" ")[0] , lastName: name.split(" ")[1], email, password }),
            });

            const data = await response.json();

            if (!response.ok){
                setError(data.message || "Signup failed. Check your details and try again.");
                return;
            }

            navigate("/login", { state: { justSignedUp: true } });

        } catch(err){
            console.error("Error signing up:", err);
            setError("Couldn’t reach TripBucket. Check your connection and try again.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div ref={signupRef} className="mx-auto flex min-h-[calc(100dvh-80px)] w-full max-w-md flex-col justify-center gap-4 px-5 py-5 short:gap-3 short:py-3">
            <div className="rounded-2xl border border-green-800 bg-white p-6 shadow-sm sm:p-8 short:py-5">
                <div className="mb-6 text-center short:mb-4">
                    <h1 className="text-4xl font-bold tracking-tight text-green-950 short:text-3xl">Create Account</h1>
                    <p className="mt-2 text-green-800 short:mt-1">Welcome to TripBucket</p>
                </div>

                <form className="flex flex-col gap-5 short:gap-3.5 short:[&_.field]:min-h-11" onSubmit={handleSubmit}>
                    {error && <Message tone="error">{error}</Message>}
                    <TextField label="Name" type="text" name="name" autoComplete="name"
                        placeholder="First and last name" value={name} disabled={isLoading} required
                        onChange={(e) => setName(e.target.value)} />
                    <TextField label="Email" type="email" name="email" autoComplete="email" spellCheck={false}
                        placeholder="you@example.com" value={email} disabled={isLoading} required
                        onChange={(e) => setEmail(e.target.value)} />
                    <PasswordField label="Password" name="password" placeholder="*****" autoComplete="new-password" hint={PASSWORD_HINT}
                        value={password} disabled={isLoading} required
                        hidden={hidePassword} onToggle={setHidePassword}
                        onChange={(e) => setPassword(e.target.value)} />
                    <button type="submit" disabled={isLoading} className="btn btn-primary btn-lg mt-3 w-full short:mt-2 short:min-h-12">
                        {isLoading && <Loader2 className="size-5 animate-spin" aria-hidden="true" />}
                        {isLoading ? "Creating Account…" : "Sign Up"}
                    </button>
                </form>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-stone-700">
                <p>Already have an account?</p>
                <Link to="/login" className="btn btn-secondary btn-sm">Log In</Link>
            </div>
        </div>
    )
}

export default Signup;
