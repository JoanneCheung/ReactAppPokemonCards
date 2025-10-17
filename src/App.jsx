import React from 'react';

const Pokecard = ({ id, name, type, base_experience }) => {
  const imgSrc = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 text-center transition-transform hover:scale-105 hover:shadow-xl">
      <h3 className="text-xl font-bold mb-2 capitalize">{name}</h3>
      <img 
        src={imgSrc} 
        alt={name}
        className="w-32 h-32 mx-auto"
      />
      <p className="text-gray-600 mt-2">Type: <span className="font-semibold capitalize">{type}</span></p>
      <p className="text-gray-600">EXP: <span className="font-semibold">{base_experience}</span></p>
    </div>
  );
};

const Pokedex = ({ pokemon = [], totalExp, isWinner }) => {
  return (
    <div className="w-full p-6 bg-white rounded-xl shadow-xl">
      <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
        {isWinner ? '🏆 Winning Hand 🏆' : 'Hand'}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        {pokemon.map(p => (
          <Pokecard
            key={p.id}
            id={p.id}
            name={p.name}
            type={p.type}
            base_experience={p.base_experience}
          />
        ))}
      </div>
      <div className="text-center mt-4 pt-4 border-t-2 border-gray-200">
        <p className="text-xl font-semibold text-gray-700">
          Total Experience: <span className="text-blue-600">{totalExp}</span>
        </p>
        {isWinner && (
          <p className="text-2xl font-bold text-green-600 mt-2 animate-pulse">
            THIS HAND WINS!
          </p>
        )}
      </div>
    </div>
  );
};

Pokedex.defaultProps = {
  pokemon: [
    {id: 4, name: 'Charmander', type: 'fire', base_experience: 62},
    {id: 7, name: 'Squirtle', type: 'water', base_experience: 63},
    {id: 11, name: 'Metapod', type: 'bug', base_experience: 72},
    {id: 12, name: 'Butterfree', type: 'flying', base_experience: 178},
    {id: 25, name: 'Pikachu', type: 'electric', base_experience: 112},
    {id: 39, name: 'Jigglypuff', type: 'normal', base_experience: 95},
    {id: 94, name: 'Gengar', type: 'poison', base_experience: 225},
    {id: 133, name: 'Eevee', type: 'normal', base_experience: 65}
  ]
};

const Pokegame = () => {
  const allPokemon = [
    {id: 4, name: 'Charmander', type: 'fire', base_experience: 62},
    {id: 7, name: 'Squirtle', type: 'water', base_experience: 63},
    {id: 11, name: 'Metapod', type: 'bug', base_experience: 72},
    {id: 12, name: 'Butterfree', type: 'flying', base_experience: 178},
    {id: 25, name: 'Pikachu', type: 'electric', base_experience: 112},
    {id: 39, name: 'Jigglypuff', type: 'normal', base_experience: 95},
    {id: 94, name: 'Gengar', type: 'poison', base_experience: 225},
    {id: 133, name: 'Eevee', type: 'normal', base_experience: 65}
  ];

  // Shuffle and split pokemon into two hands
  const shuffled = [...allPokemon].sort(() => Math.random() - 0.5);
  const hand1 = shuffled.slice(0, 4);
  const hand2 = shuffled.slice(4, 8);

  // Calculate total experience for each hand
  const exp1 = hand1.reduce((sum, p) => sum + p.base_experience, 0);
  const exp2 = hand2.reduce((sum, p) => sum + p.base_experience, 0);

  // Determine winner
  const hand1Wins = exp1 > exp2;
  const hand2Wins = exp2 > exp1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 py-8 px-4">
      <h1 className="text-5xl font-bold text-center mb-8 text-red-600">Pokemon Battle!</h1>
      <p className="text-center text-gray-700 mb-8 text-lg">
        Refresh the page to get new random hands
      </p>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Pokedex pokemon={hand1} totalExp={exp1} isWinner={hand1Wins} />
        <Pokedex pokemon={hand2} totalExp={exp2} isWinner={hand2Wins} />
      </div>
    </div>
  );
};

const App = () => {
  return <Pokegame />;
};

export default App;