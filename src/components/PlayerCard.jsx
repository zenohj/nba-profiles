const teamLogos = {
  "Los Angeles Lakers": "https://www.logocdn.com/nba/lakers.svg",
  "Golden State Warriors": "https://www.logocdn.com/nba/warriors.svg",
  "Boston Celtics": "https://www.logocdn.com/nba/celtics.svg",
  "Miami Heat": "https://www.logocdn.com/nba/heat.svg",
  "Chicago Bulls": "https://www.logocdn.com/nba/bulls.svg",
  // Add more teams as needed

};

export default function PlayerCard({ player }) {
  const logo = teamLogos[player.team?.full_name] || "https://via.placeholder.com/80";

  return (
    <div className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition">
      <img
        src={logo}
        alt={player.team?.full_name}
        className="w-16 h-16 object-contain mb-2"
      />
      <h2 className="text-xl font-bold text-blue-700">
        {player.first_name} {player.last_name}
      </h2>
      <p className="text-gray-600">Team: {player.team?.full_name || "N/A"}</p>
      <p className="text-gray-600">Position: {player.position || "N/A"}</p>
    </div>
  );
}