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

  const foundUser = users.find((user) => user.id === Number(search));


  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Search Users</h1>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by id..."
        className="w-full p-3 border rounded-lg mb-4"
      />

      {search ? (
        foundUser ? (
          <div className="p-4 border rounded-lg mb-2">
            <p className="font-semibold">{foundUser.name}</p>
            <p className="text-sm text-gray-600">{foundUser.role}</p>
          </div>
        ) : (
          <p className="text-gray-600">No users to show</p>
        )
      ) : (
        users.map((user) => (
          <div className="p-4 border rounded-lg mb-2" key={user.id}>
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-gray-600">{user.role}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default LearnFilter;
