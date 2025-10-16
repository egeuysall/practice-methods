'use client';

import React from "react";
import { useState } from "react";

const LearnFilter: React.FC = () => {
  const [search, setSearch] = useState('');

  const users = [
    { id: 1, name: 'Ege', role: 'admin' },
    { id: 2, name: 'Sarah', role: 'user' },
    { id: 3, name: 'Mike', role: 'admin' },
    { id: 4, name: 'Lisa', role: 'user' },
  ];

  const filteredUsers = users.filter((user) => {
    return user.name.toLowerCase().includes(search.toLowerCase())
  });


  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Search Users</h1>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name..."
        className="w-full p-3 border rounded-lg mb-4"
      />

      <p className="text-gray-600 mb-4">Found: {filteredUsers.length} users</p>

      {filteredUsers.map((user) => (
        <div key={user.id} className="p-4 border rounded-lg mb-2">
          <p className="font-semibold">{user.name}</p>
          <p className="text-sm text-gray-600">{user.role}</p>
        </div>
      ))}
    </div>
  );
}

export default LearnFilter;
