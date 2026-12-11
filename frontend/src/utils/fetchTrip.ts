import type { tripInterface } from '../types/tripInterface';
const API_BASE = import.meta.env.VITE_API_URL;

export const fetchTrip = async (tripId: string): Promise<tripInterface | null> => {
    try {
        const response = await fetch(`${API_BASE}/api/v1/trip/single/${tripId}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `${localStorage.getItem("token")}`,
            },
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Backend error:", errorText);
            throw new Error("Failed to fetch trip");
        }

        const data = await response.json();
        return data.trip ?? null;
    } catch (err) {
        console.error("Error fetching trip:", err);
        return null;
    }
};
