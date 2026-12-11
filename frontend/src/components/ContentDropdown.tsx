import { useState } from 'react';
import {MemoizedEdit} from '../assets/edit';
import {MemoizedTrash} from '../assets/trash';
import { useModalStore, useTypeofAlertStore } from '../store';
import type { ContentDropDownType } from '../types/ContentDropDownType';
const API_BASE = import.meta.env.VITE_API_URL; 

const ContentDropdown = ({tripId, contentId, setOpenDropdownId, refreshContent}: ContentDropDownType) => 
{
  const { setToggleAlert } = useTypeofAlertStore();
  const { isEditContentOpen, openEditContent} = useModalStore();
  const [confirming, setConfirming] = useState(false);

  const deleteContent = async () => {
        try {
            const response = await fetch(`${API_BASE}/api/v1/content/${tripId}/delete/${contentId}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                Authorization: `${localStorage.getItem("token")}`,
                },
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error("Backend error:", errorText);
                throw new Error("Failed to delete content");
            }

            await refreshContent();
            setToggleAlert(true);

        } catch (err) {
            console.error("Error deleting content:", err);
        }
  };

  return (
    <div className="menu w-44">
      <button type="button" className="menu-item"
        onClick={() => {
          setOpenDropdownId(null);
          openEditContent(!isEditContentOpen);
        }}>
        <MemoizedEdit />
        Edit
      </button>
      {/* Deleting can't be undone, so it takes a second click */}
      <button type="button"
        className={`menu-item ${confirming ? "bg-green-800 text-white hover:bg-green-700 hover:text-white" : ""}`}
        onClick={() => {
          if (!confirming) {
            setConfirming(true);
            return;
          }
          setOpenDropdownId(null);
          deleteContent();
        }}>
        <MemoizedTrash />
        <span aria-live="polite">{confirming ? "Confirm Delete" : "Delete"}</span>
      </button>
    </div>
  );
};

export default ContentDropdown;
