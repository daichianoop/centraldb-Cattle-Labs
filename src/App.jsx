import React, { useState } from 'react';
import './App.css'; // You will still need the App.css file for the background styles

// DATA: All 40 cow breeds are now included directly in this file
const cowBreeds = [
    { id: 1, name: "Gir", location: "Gujarat, India", description: "High milk yield, resilient to heat.", useCount: 120 },
    { id: 2, name: "Sahiwal", location: "Punjab, India", description: "Renowned dairy breed with disease resistance.", useCount: 95 },
    { id: 3, name: "Red Sindhi", location: "Sindh, Pakistan", description: "Hardy dairy breed thriving in tropical climates.", useCount: 88 },
    { id: 4, name: "Tharparkar", location: "Rajasthan, India", description: "Dual-purpose breed, milk and draught.", useCount: 80 },
    { id: 5, name: "Kankrej", location: "Gujarat, India", description: "Strong draught breed with good milk production.", useCount: 76 },
    { id: 6, name: "Ongole", location: "Andhra Pradesh, India", description: "Large beef breed, known for strength.", useCount: 90 },
    { id: 7, name: "Hariana", location: "Haryana, India", description: "Good milk producer, well-adapted to plains.", useCount: 65 },
    { id: 8, name: "Punganur", location: "Andhra Pradesh, India", description: "Small breed, high-fat milk.", useCount: 50 },
    { id: 9, name: "Rathi", location: "Rajasthan, India", description: "Dairy breed, disease-resistant.", useCount: 72 },
    { id: 10, name: "Gaolao", location: "Maharashtra, India", description: "Dual-purpose, known for draught.", useCount: 68 },
    { id: 11, name: "Malvi", location: "Madhya Pradesh, India", description: "Medium-sized, hardy breed.", useCount: 55 },
    { id: 12, name: "Sahiwal Cross", location: "Punjab, India", description: "Crossbred for better milk yield.", useCount: 92 },
    { id: 13, name: "Amrit Mahal", location: "Karnataka, India", description: "Strong draught breed, ancient lineage.", useCount: 60 },
    { id: 14, name: "Red Dane", location: "Denmark", description: "European dairy breed.", useCount: 42 },
    { id: 15, name: "Jersey", location: "Jersey Island", description: "High butterfat milk, small breed.", useCount: 110 },
    { id: 16, name: "Holstein Friesian", location: "Netherlands", description: "Highest milk-yielding breed.", useCount: 130 },
    { id: 17, name: "Brown Swiss", location: "Switzerland", description: "Good milk and strong frame.", useCount: 85 },
    { id: 18, name: "Ayrshire", location: "Scotland", description: "Red and white dairy breed.", useCount: 60 },
    { id: 19, name: "Guernsey", location: "Guernsey Island", description: "Rich milk with high butterfat.", useCount: 75 },
    { id: 20, name: "Kefalonia", location: "Greece", description: "Rare dairy breed.", useCount: 40 },
    { id: 21, name: "Limousin", location: "France", description: "Popular beef breed.", useCount: 105 },
    { id: 22, name: "Charolais", location: "France", description: "Heavy beef breed.", useCount: 115 },
    { id: 23, name: "Hereford", location: "England", description: "Distinctive white face, beef breed.", useCount: 125 },
    { id: 24, name: "Angus", location: "Scotland", description: "Black beef breed, popular worldwide.", useCount: 140 },
    { id: 25, name: "Brahman", location: "USA", description: "Humped breed, heat-resistant.", useCount: 98 },
    { id: 26, name: "Murray Grey", location: "Australia", description: "Dual-purpose breed.", useCount: 70 },
    { id: 27, name: "Simmental", location: "Switzerland", description: "Large dairy and beef breed.", useCount: 90 },
    { id: 28, name: "Belgian Blue", location: "Belgium", description: "Muscular beef breed.", useCount: 80 },
    { id: 29, name: "Dexter", location: "Ireland", description: "Small dual-purpose breed.", useCount: 50 },
    { id: 30, name: "Red Poll", location: "England", description: "Dual-purpose, hardy breed.", useCount: 65 },
    { id: 31, name: "Shorthorn", location: "England", description: "Beef and dairy, adaptable.", useCount: 78 },
    { id: 32, name: "Ankole-Watusi", location: "Uganda", description: "Huge horned breed.", useCount: 55 },
    { id: 33, name: "Galloway", location: "Scotland", description: "Beef breed, hardy in cold climates.", useCount: 60 },
    { id: 34, name: "Chianina", location: "Italy", description: "One of the tallest beef breeds.", useCount: 85 },
    { id: 35, name: "Fleckvieh", location: "Germany", description: "Dual-purpose, European breed.", useCount: 88 },
    { id: 36, name: "Normande", location: "France", description: "High-fat milk, beef as well.", useCount: 70 },
    { id: 37, name: "Texas Longhorn", location: "USA", description: "Long horns, hardy beef breed.", useCount: 90 },
    { id: 38, name: "Jersey Cross", location: "Various", description: "Crossbred for high butterfat milk.", useCount: 95 },
    { id: 39, name: "Holstein Cross", location: "Various", description: "Crossbred for milk yield.", useCount: 110 },
    { id: 40, name: "Friesian", location: "Netherlands", description: "Classic high-yield dairy breed.", useCount: 120 },
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter the breeds in real-time based on the search term
  const filteredBreeds = cowBreeds.filter(breed =>
    breed.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    breed.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container ">
      <div className="bg-[url('/cow.gif')] bg-cover bg-center bg-no-repeat w-full relative">
        <div className="absolute inset-0"></div>
        {/* Header: No separate component, JSX is placed directly here */}
        <header className="w-full backdrop-blur-sm p-4 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
          
            <nav className="flex space-x-6 text-sm text-gray-300">
              <a href="https://under-cooked-25.vercel.app/" className="hover:text-white transition-colors">
              <img src="/namelogo1.png" alt="logo" height={80}/></a>
            </nav>
          </div>
        </header>

        <main className="max-w-4xl mx-auto py-10 px-4">
          <h1 className="text-5xl font-extrabold text-white text-center mb-4 drop-shadow-lg">
            All Cow Breeds
          </h1>

          {/* Search Bar */}
          <div className="mb-10 px-4">
          
          </div>

          {/* List of Breeds */}
          <div className="flex flex-col gap-4">
            {filteredBreeds.length > 0 ? (
              filteredBreeds.map((breed) => (
                // Breed Card: No separate component, JSX is mapped directly
                <div key={breed.id} className="bg-black/60 backdrop-blur-sm border border-gray-500/30 rounded-xl p-6 text-white text-left hover:bg-black/80 hover:border-gray-400/50 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2 gap-2">
                    <h3 className="text-2xl font-bold text-white">{breed.name}</h3>
                    <p className="text-sm text-gray-400">{breed.location}</p>
                  </div>
                  <p className="text-gray-200">{breed.description}</p>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-300 text-xl">No breeds found.</p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App; 