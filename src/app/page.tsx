import PokemonCard from "../components/PokemonCard";

export default async function Home() {
  const data = await getPokemons(24);
  return (
    <main className="container py-5">
      <h1 className="container mb-5">Pokedex con NextJS y Bootstrap</h1>

      <div className="row g-4">
        {data.results.map((pokemon) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={pokemon.name}>
            <PokemonCard name={pokemon.name} url={pokemon.url} />
          </div>
        ))}
      </div>
    </main>
  );
}
