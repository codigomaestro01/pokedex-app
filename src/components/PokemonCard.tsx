import { Card } from "react-bootstrap";
import { PokemonResult } from "../services/pokeApi";
import Link from "next/link";

export default function PokemonCard({ name, url }: PokemonResult) {
  const id = url.split("/").filter(Boolean).pop();
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  return (
    <Card className="mb-4 shadow-sm text-center h-100">
      <Card.Img
        variant="top"
        src={imageUrl}
        alt={name}
        style={{ width: "150px", margin: "1rem auto 0" }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="text-capitalize">{name}</Card.Title>
        <Link href={`/pokemon/${id}`} className="btn btn-primary mt-auto">
          Ver detalles
        </Link>
      </Card.Body>
    </Card>
  );
}
