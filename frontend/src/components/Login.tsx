import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Loader2 } from 'lucide-react';
import { useHidePassword, useTypeofAlertStore } from "../store";
import { useReveal } from "../lib/useReveal";
import { TextField, PasswordField } from "./ui/fields";
import Message from "./ui/Message";
import Toast from "./ui/Toast";

const API_BASE = import.meta.env.VITE_API_URL; 

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const justSignedUp = Boolean(useLocation().state?.justSignedUp);
    const { hidePassword, setHidePassword } = useHidePassword();
    const navigate = useNavigate(); 
    const loginRef = useRef<HTMLDivElement | null>(null);
    const {toggleAlert, setToggleAlert} = useTypeofAlertStore();

    useReveal(loginRef);

    // IDs of the pending "backend warming up" timers, so they can be cancelled
    const alertTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

    const clearAlert = useCallback(() => {
        alertTimers.current.forEach(clearTimeout);
        alertTimers.current = [];
        setToggleAlert(false);
    }, [setToggleAlert]);

    // Cancel the timers and hide the alert when leaving the page
    useEffect(() => clearAlert, [clearAlert]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        // Show the warm-up alert only if login takes more than 5s, then hide it after 15s
        const showTimer = setTimeout(() => {
            setToggleAlert(true);
            alertTimers.current.push(setTimeout(() => setToggleAlert(false), 15000));
        }, 5000);
        alertTimers.current.push(showTimer);

        try {
            const response = await fetch(`${API_BASE}/api/v1/user/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json().catch(() => ({}));

            // Request finished: cancel the warm-up alert before showing any result
            clearAlert();

            if (!response.ok) {
                setError(data.message || "Login failed. Check your email and password, then try again.");
                setIsLoading(false);
                return;
            }

            localStorage.setItem("token", data.token);
            navigate("/trips");

        } catch (err) {
            clearAlert();
            console.error("Error logging in:", err);
            setError("Couldn’t reach TripBucket. Check your connection and try again.");
            setIsLoading(false);
        }
    };

    const handleClose = () => {
        setToggleAlert(false);
    }

    return (
        <div ref={loginRef} className="mx-auto flex min-h-[calc(100dvh-80px)] w-full max-w-md flex-col justify-center gap-4 px-5 py-5 short:gap-3 short:py-3">
            <div className="rounded-2xl border border-green-800 bg-white p-6 shadow-sm sm:p-8 short:py-5">
                <div className="mb-6 text-center short:mb-4">
                    <h1 className="text-4xl font-bold tracking-tight text-green-950 short:text-3xl">Log In</h1>
                    <p className="mt-2 text-green-800 short:mt-1">Build your bucket list</p>
                </div>

                <form className="flex flex-col gap-5 short:gap-3.5 short:[&_.field]:min-h-11" onSubmit={handleSubmit}>
                    {justSignedUp && !error && (
                        <Message tone="success">Your account is ready. Log in to start planning.</Message>
                    )}
                    {error && <Message tone="error">{error}</Message>}
                    <TextField label="Email" type="email" name="email" autoComplete="email" spellCheck={false}
                        placeholder="you@example.com" value={email} disabled={isLoading} required
                        onChange={(e) => setEmail(e.target.value)} />
                    <PasswordField label="Password" name="password" placeholder="*****" autoComplete="current-password"
                        value={password} disabled={isLoading} required
                        hidden={hidePassword} onToggle={setHidePassword}
                        onChange={(e) => setPassword(e.target.value)} />
                    <button type="submit" disabled={isLoading} className="btn btn-primary btn-lg mt-3 w-full short:mt-2 short:min-h-12">
                        {isLoading && <Loader2 className="size-5 animate-spin" aria-hidden="true" />}
                        {isLoading ? "Logging In…" : "Log In"}
                    </button>
                </form>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-stone-700">
                <p>Don’t have an account?</p>
                <Link to="/signup" className="btn btn-secondary btn-sm">Sign Up</Link>
            </div>

            {toggleAlert && (
                <Toast onClose={handleClose}>
                    Hang tight! Your adventure is loading in about 50 seconds as our backend warms up.
                </Toast>
            )}
        </div>
    )
}

export default Login;
