import React, { useEffect, useState } from "react";
import PlayerCard from "./components/PlayerCard";

function App() {
  const [players, setPlayers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const cached = localStorage.getItem("nbaPlayers");
    if (cached) {
      setPlayers(JSON.parse(cached));
    } else {
      fetch("http://localhost:8000/players?page=1")
        .then(res => res.json())
        .then(data => {
          console.log("Fetched players:", data);
          setPlayers(data.data || []);
          localStorage.setItem("nbaPlayers", JSON.stringify(data.data || []));
        });
    }
  }, []);

  const filteredPlayers = players.filter(player => {
    const fullName = `${player.first_name} ${player.last_name}`.toLowerCase();
    const teamName = player.team?.full_name?.toLowerCase() || "";
    return (
      fullName.includes(search.toLowerCase()) ||
      teamName.includes(search.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
        🏀 NBA Player Profiles
      </h1>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search by name or team..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="px-4 py-2 border rounded w-full max-w-md"
        />
      </div>

      {filteredPlayers.length === 0 ? (
        <p className="text-center text-gray-500">No players found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filteredPlayers.map(player => (
            <PlayerCard key={player.id} player={player} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;