import CategoryGrid from "../components/home/CategoryGrid";
import Hero from "../components/home/Hero";

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <CategoryGrid />
    </div>
  );
}