import Header from "../components/Header";
import Hero from "@/components/Hero";
export default function Home() {
  return (
    <div className=" bg-zinc-50 font-sans dark:bg-black">
      <Header />
      <main className="px-4 md:px-6 ">
        {/* Hero Section : codde-clean */}
        <Hero />
      </main>
    </div>
  );
}
