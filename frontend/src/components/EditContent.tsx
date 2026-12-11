import { useState, useEffect } from "react";
import Modal from "./ui/Modal";
import Message from "./ui/Message";
import ContentFields from "./ContentFields";
import type { EditContentProp } from "../types/EditContentProps";
import { useModalStore } from "../store";
const API_BASE = import.meta.env.VITE_API_URL; 

const EditContent = (
  {tripId, contentId, refreshContent, onClose}: EditContentProp) => {
    
    const { openEditContent} = useModalStore();
    const [error, setError] = useState("");
    const [EditformData, setEditFormData] = useState({
        type: "note",
        title: "",
        value: ""
      });

    useEffect(() => {
      const fetchContentToEdit = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/v1/content/${tripId}/${contentId}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${localStorage.getItem("token")}`,
          },
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.error("Backend error:", errorText);
          throw new Error("Failed to fetch trip's content data");
        }

        const data = await response.json();
        setEditFormData({
          type: data.content.type || "note",
          title: data.content.title || "",
          value: data.content.value || ""
        });
        
      } catch (err) {
            console.error("Error fetching trip's content:", err);
            return [];
      }
    };

     fetchContentToEdit(); 
  }, [tripId, contentId])

    const handleClose = () => {
        openEditContent(false);
        if (onClose) { 
          onClose(); 
        }
    };

    const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
      ) => {
      const { name, value } = e.target;
      setEditFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        try{
            const response = await fetch(`${API_BASE}/api/v1/content/${tripId}/edit/${contentId}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `${localStorage.getItem("token")}`,
                    },
                    body: JSON.stringify(EditformData),
                    });

                    if (!response.ok) throw new Error("Failed to edit content to your trip");

                    refreshContent();
                    handleClose();

          } catch(err){
              console.log("Error Detail:" , err)
              setError("Couldn’t save your changes. Check your connection and try again.");
          }
    }

    return (
        <Modal title="Edit Content" onClose={handleClose}>
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                <ContentFields formData={EditformData} onChange={handleChange} />
                {error && <Message tone="error">{error}</Message>}
                <button type="submit" className="btn btn-primary w-full">Save Changes</button>
            </form>
        </Modal>
    );
}

export default EditContent;
