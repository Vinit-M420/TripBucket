import { useState } from 'react';
import Modal from "./ui/Modal";
import Message from "./ui/Message";
import { TextField } from "./ui/fields";
import VisibilityField from "./VisibilityField";
import type { AddTripProp } from '../types/AddTripProp';
import { useToggleAddStore } from '../store';
const API_BASE = import.meta.env.VITE_API_URL; 

const AddTrip = ({ onClose, refreshTrips }: AddTripProp) => {
  
  const {toggleAddTrip, setToggleAddTrip} = useToggleAddStore();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    destination: "",
    from_date: "",
    to_date: "",
    bannerURL: "",
    isPublic: false,
  });
  
  const handleClose = () => {
    setToggleAddTrip(false);
    if (onClose) onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const response = await fetch(`${API_BASE}/api/v1/trip/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to add trip");
      refreshTrips();
      handleClose();

    } catch (err) {
      setError("Couldn’t save this trip. Check your connection and try again.");
      console.error("Error Detail:", err);
    }
  };

  if (!toggleAddTrip) return null;

  return (
    <Modal title="Add Trip" subtitle="One trip at a time" onClose={handleClose}>
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <TextField label="Destination" type="text" name="destination" autoComplete="off" maxLength={50}
          placeholder="Where to?" value={formData.destination} onChange={handleChange} required />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <TextField label="From Date (optional)" type="date" name="from_date" max={formData.to_date || undefined}
            value={formData.from_date} onChange={handleChange} />
          <TextField label="To Date (optional)" type="date" name="to_date" min={formData.from_date || undefined}
            value={formData.to_date} onChange={handleChange} />
        </div>
        <VisibilityField isPublic={formData.isPublic}
          onChange={(isPublic) => setFormData((prev) => ({ ...prev, isPublic }))} />
        <TextField label="Banner URL (optional)" type="text" inputMode="url" name="bannerURL" autoComplete="off"
          placeholder="https://…" value={formData.bannerURL} onChange={handleChange} />
        {error && <Message tone="error">{error}</Message>}
        <button type="submit" className="btn btn-primary w-full">Save Trip</button>
      </form>
    </Modal>
  );
};

export default AddTrip;
