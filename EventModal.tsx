"use client";

import { useState } from "react";

type EventModalProps = {
  isOpen: boolean;
  selectedDate: string;
  onClose: () => void;
  onSave: (title: string) => void;
};

export default function EventModal({
  isOpen,
  selectedDate,
  onClose,
  onSave,
}: EventModalProps) {
  const [title, setTitle] = useState("");

  if (!isOpen) return null;

  const handleSave = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    onSave(trimmed);
    setTitle("");
  };

  const handleClose = () => {
    setTitle("");
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h3>Add Event</h3>
        <p className="modal-date">{selectedDate}</p>
        <input
          className="modal-input"
          placeholder="Event title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={handleClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
