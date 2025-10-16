'use client';

import { useState } from 'react';

export default function LearnSort() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Mike', age: 25 },
    { id: 2, name: 'Ege', age: 15 },
    { id: 3, name: 'Sarah', age: 30 },
    { id: 4, name: 'Lisa', age: 20 },
  ]);

  const sortByAge = () => {
    const sorted = [...users].sort((a, b) => {
      return b.age - a.age;
    });
    setUsers(sorted);
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Sort Users</h1>

      <div className="flex gap-2 mb-6">
        <button
          onClick={sortByAge}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Sort by Age
        </button>
      </div>

      <div className="space-y-2">
        {users.map((user) => (
          <div key={user.id} className="p-4 border rounded-lg flex justify-between">
            <span className="font-semibold">{user.name}</span>
            <span className="text-gray-600">{user.age} years old</span>
          </div>
        ))}
      </div>
    </div>
  );
}
