import React from "react";

const LearnMap: React.FC = () => {
  const users = [
    {
      id: 1,
      name: "John Doe",
      email: "johndoe@example.com",
      location: "New York, NY",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "janesmith@example.com",
      location: "Los Angeles, CA",
    },
    {
      id: 3,
      name: "Bob Johnson",
      email: "bobjohnson@example.com",
      location: "Chicago, IL",
    },
  ];

  return (
    <main className="flex flex-col items-center gap-4 pt-24 text-center">
      <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-center">Practice Map</h1>
      {users.map((user) => (
          <div className="text-center" key={user.id}>
            <h2 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-center">{user.name}</h2>
            <p className="text-sm md:text-base lg:text-lg xl:text-xl text-center">{user.email}</p>
            <p className="text-sm md:text-base lg:text-lg xl:text-xl text-center">{user.location}</p>
          </div>
      ))}
    </main>
  );
}

export default LearnMap;
