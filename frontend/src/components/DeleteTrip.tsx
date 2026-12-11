import { useState } from 'react';
import Modal from './ui/Modal';
import Message from './ui/Message';
import { useModalStore, useTypeofAlertStore } from '../store';
const API_BASE = import.meta.env.VITE_API_URL; 

export type DeleteTripProps = {
  onClose: (shouldRefresh?: boolean) => void;
};

const DeleteTrip = ({ onClose }: DeleteTripProps) => {
    const { deletingTripId , openDeleteTrip } = useModalStore();
    const [error, setError] = useState("");
    const {setToggleAlert} = useTypeofAlertStore();
    

    
    const deleteTrip = async () => {
        setError("");
        try {
            const response = await fetch(`${API_BASE}/api/v1/trip/delete/${deletingTripId}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                Authorization: `${localStorage.getItem("token")}`,
                },
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error("Backend error:", errorText);
                throw new Error("Failed to delete trip");
            }
            onClose(true);
            // await refreshTrips();
            setToggleAlert(true);

        } catch (err) {
            console.error("Error deleting trip:", err);
            setError("Couldn’t delete this trip. Check your connection and try again.");
        }
    };
    

    const handleClose = () => {
          openDeleteTrip(false, null);
          if (onClose) {
          onClose(false);
          }
    };

    return (
        <Modal title="Delete this trip?" onClose={handleClose}>
            <p className="text-stone-700">You can’t undo this.</p>
            {error && <div className="mt-4"><Message tone="error">{error}</Message></div>}
            <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" className="btn btn-primary" onClick={deleteTrip}>Delete Trip</button>
                <button type="button" className="btn btn-secondary" onClick={handleClose}>Cancel</button>
            </div>
        </Modal>
    )
}

export default DeleteTrip;
