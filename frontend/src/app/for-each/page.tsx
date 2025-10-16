'use client';

export default function LearnForEach() {
  const users = [
    { id: 1, name: 'Ege' },
    { id: 2, name: 'Sarah' },
    { id: 3, name: 'Mike' },
  ];

  // forEach - just does something with each item
  const handleClick = () => {
    users.forEach((user) => {
      console.log(`User: ${user.name}`);
    });
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">ForEach Example</h1>
      <button
        onClick={handleClick}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        Log All Users
      </button>
    </div>
  );
}
