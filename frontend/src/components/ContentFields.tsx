import { useId } from "react";
import { TextField } from "./ui/fields";

type ContentFormData = { type: string; title: string; value: string };

type ContentFieldsProps = {
  formData: ContentFormData;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
};

const valueLabels: Record<string, { label: string; placeholder: string }> = {
  note: { label: "Note", placeholder: "Places to eat, things to pack…" },
  link: { label: "Link URL", placeholder: "https://…" },
  image: { label: "Image URL", placeholder: "https://…" },
  video: { label: "Video URL", placeholder: "https://www.youtube.com/watch?v=…" },
};

// The fields shared by the Add Content and Edit Content forms
const ContentFields = ({ formData, onChange }: ContentFieldsProps) => {
  const id = useId();
  const { label, placeholder } = valueLabels[formData.type] ?? valueLabels.note;

  return (
    <>
      <div>
        <label htmlFor={`${id}-type`} className="field-label">Type</label>
        <select id={`${id}-type`} name="type" value={formData.type} onChange={onChange} className="field">
          <option value="note">Note</option>
          <option value="link">Link</option>
          <option value="image">Image</option>
          <option value="video">Video</option>
        </select>
      </div>
      <TextField label="Title" type="text" name="title" autoComplete="off" value={formData.title} onChange={onChange} />
      <div>
        <label htmlFor={`${id}-value`} className="field-label">{label}</label>
        <textarea id={`${id}-value`} name="value" rows={4} placeholder={placeholder}
          value={formData.value} onChange={onChange} className="field block" />
      </div>
    </>
  );
};

export default ContentFields;
