import { useState } from "react";
import Modal from "./ui/Modal";
import Message from "./ui/Message";
import ContentFields from "./ContentFields";
import type { AddContentProp } from "../types/AddContentProp";
import { useToggleAddStore } from "../store";
const API_BASE = import.meta.env.VITE_API_URL; 

const AddContent = ({tripId, refreshContent, onClose}: AddContentProp) => {
  
  const {toggleAddContent, setToggleAddContent} = useToggleAddStore();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
        type: "note",
        title: "",
        value: ""
      });

  const handleClose = () => {
        setToggleAddContent(false);
        if (onClose) { onClose(); }
    };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

    const handleSubmit = async (e: React.FormEvent) => {
          e.preventDefault();
          setError("");
          try{
            const response = await fetch(`${API_BASE}/api/v1/content/${tripId}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `${localStorage.getItem("token")}`,
                    },
                    body: JSON.stringify(formData),
                    });

                    if (!response.ok) throw new Error("Failed to add content to your trip");

                    refreshContent();
                    handleClose();

          } catch(err){
              console.log("Error Detail:" , err)
              setError("Couldn’t save this content. Check your connection and try again.");
          }
    }

    if (!toggleAddContent) return null;

    return (
        <Modal title="Add Content" onClose={handleClose}>
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                <ContentFields formData={formData} onChange={handleChange} />
                {error && <Message tone="error">{error}</Message>}
                <button type="submit" className="btn btn-primary w-full">Save Content</button>
            </form>
        </Modal>
    );
}

export default AddContent;
