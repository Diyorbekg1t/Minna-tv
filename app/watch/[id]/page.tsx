import { allCatalogMovies } from "../../data";
import WatchClient from "./WatchClient";

export function generateStaticParams() {
  return allCatalogMovies.map((movie) => ({
    id: movie.id.toString(),
  }));
}

interface WatchPageProps {
  params: Promise<{ id: string }>;
}

export default async function WatchPage({ params }: WatchPageProps) {
  const { id } = await params;
  return <WatchClient id={id} />;
}
