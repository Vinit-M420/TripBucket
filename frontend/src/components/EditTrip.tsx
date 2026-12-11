import { useState, useEffect } from 'react';
import type { tripInterface } from '../types/tripInterface';
import Modal from "./ui/Modal";
import Message from "./ui/Message";
import { TextField } from "./ui/fields";
import VisibilityField from "./VisibilityField";
import { useModalStore, useTypeofAlertStore } from '../store';
const API_BASE = import.meta.env.VITE_API_URL; 

export type EditTripProps = {
  onClose: (shouldRefresh: boolean) => void;
};


const EditTrip = ({ onClose }: EditTripProps ) => {
    const { editingTripId , openEditTrip } = useModalStore();
    const {setToggleAlert} = useTypeofAlertStore();
    const [isPublic, setIsPublic] = useState<boolean>(true);
    const [trip, setTrip] = useState<tripInterface | null>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTrip = async () => {
        try {
            const response = await fetch(`${API_BASE}/api/v1/trip/single/${editingTripId}`, {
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
            setTrip(data.trip);
            setIsPublic(data.trip.isPublic);
            // console.log(data);

        } catch (err) {
            console.error("Error fetching trip:", err);
        }
        };

        fetchTrip();
    }, [editingTripId]);


    if (!trip) return null;

    const handleClose = () => {
          openEditTrip(false, null);
          if (onClose) {
          onClose(false);
          }
    };

     const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        try {
          const payload = {
            destination: trip.destination,
            isPublic,
            from_date: trip.from_date ? new Date(trip.from_date).toISOString() : '',
            to_date: trip.to_date ? new Date(trip.to_date).toISOString() : '',
            bannerURL: trip.bannerURL,
          };
          const response = await fetch(`${API_BASE}/api/v1/trip/edit/${editingTripId}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `${localStorage.getItem("token")}`,
            },
            body: JSON.stringify(payload),
          });

          // console.log(response);

          if (!response.ok) {
            const errorText = await response.text();
            console.error("Update failed:", errorText);
            throw new Error("Failed to update trip");

          }
          
          onClose(true);
          setToggleAlert(true);
        } 
        catch (err) {
          console.error("Error saving trip:", err);
          setError("Couldn’t save your changes. Check your connection and try again.");
        }
      };


    const fromDate = trip.from_date ? trip.from_date.split("T")[0] : "";
    const toDate = trip.to_date ? trip.to_date.split("T")[0] : "";

    return (
      <Modal title="Edit Trip" onClose={handleClose}>
        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <TextField label="Destination" type="text" name="destination" autoComplete="off" maxLength={50} required
            value={trip.destination || ""} onChange={(e) => setTrip({ ...trip, destination: e.target.value })} />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <TextField label="From Date (optional)" type="date" name="from_date" max={toDate || undefined}
              value={fromDate} onChange={(e) => setTrip({ ...trip, from_date: e.target.value })} />
            <TextField label="To Date (optional)" type="date" name="to_date" min={fromDate || undefined}
              value={toDate} onChange={(e) => setTrip({ ...trip, to_date: e.target.value })} />
          </div>
          <VisibilityField isPublic={isPublic} onChange={setIsPublic} />
          <TextField label="Banner URL (optional)" type="text" inputMode="url" name="bannerURL" autoComplete="off"
            placeholder="https://…" value={trip.bannerURL || ""}
            onChange={(e) => setTrip({ ...trip, bannerURL: e.target.value })} />
          {error && <Message tone="error">{error}</Message>}
          <button type="submit" className="btn btn-primary w-full">Save Changes</button>
        </form>
      </Modal>
    );
};

export default EditTrip;
