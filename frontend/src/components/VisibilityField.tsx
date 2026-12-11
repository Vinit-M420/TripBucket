// Public / private choice shared by the Add Trip and Edit Trip forms
const VisibilityField = ({ isPublic, onChange }: { isPublic: boolean; onChange: (isPublic: boolean) => void }) => (
  <fieldset>
    <legend className="field-label">Status</legend>
    <div className="flex gap-2">
      {[{ label: "Public", value: true }, { label: "Private", value: false }].map(({ label, value }) => (
        <label key={label} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl pr-4">
          <input type="radio" name="isPublic" className="size-4.5 accent-green-800"
            checked={isPublic === value} onChange={() => onChange(value)} />
          {label}
        </label>
      ))}
    </div>
    <p className="text-sm text-stone-600">
      {isPublic ? "Anyone with the share link can view this trip." : "Only you can see this trip."}
    </p>
  </fieldset>
);

export default VisibilityField;
