'use client';
import { useState } from 'react';
import axios from 'axios';

interface Props {
  userId: string;
  onClose: () => void;
  onUpdate: () => void;
}

export default function EditUserDialog({ userId, onClose, onUpdate }: Props) {
  const [name, setName] = useState('');
  
  const handleSave = async () => {
    // API #13: POST user_account (Edit User)
    await axios.post('/api/user_account', {
      user_id: userId,
      name: name
    });
    onUpdate();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-lg">
        <h2 className="text-xl font-bold mb-4">Edit User (US_030)</h2>
        <input 
          className="border p-2 w-full mb-4"
          placeholder="New Name"
          onChange={(e) => setName(e.target.value)}
        />
        <div className="flex gap-2">
          <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2">Save</button>
          <button onClick={onClose} className="bg-gray-300 px-4 py-2">Cancel</button>
        </div>
      </div>
    </div>
  );
}