export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 text-center">
      
      <h1 className="text-4xl md:text-6xl font-bold mb-6">
        Seliorah
      </h1>

      <h2 className="text-xl md:text-2xl text-gray-300 mb-6">
        Personalized Fitness Plans for Skinny-Fat Body Types
      </h2>

      <p className="max-w-xl text-gray-400 mb-8">
        Tighten your waist. Build glutes. Lose fat.
        Structured training plans designed specifically for body recomposition.
      </p>

      <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:opacity-80 transition">
        Get My Plan
      </button>

    </main>
  );
} 