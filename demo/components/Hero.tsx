import Image from "next/image";
function Hero() {
  return (
    <section className="py-8 bg-white flex flex-col md:flex-row min-h-screen">
      <div className="py-4">
        <h1 className="text-5xl capitalize p-2 font-semibold text-blue-800/80">
          expert medical care curated for you
        </h1>
        <p className="text-2xl p-3 text-blue-800/60">
          Providing personalized care and treatment for your optimal health and
          well-being
        </p>
        <div className=" flex gap-6 items-center justify-center py-6 ">
          <button className="py-4 bg-blue-800 px-8 rounded-full text-neutral-200 dark:text-neutral-800 hover:text-neutral-700 hover:bg-transparent hover:border hover:border-blue-800">
            get started
          </button>
          <button className="py-4 border border-blue-800 hover:bg-blue-800 px-8 rounded-full  text-neutral-800 dark:text-neutral-200 hover:text-neutral-200">
            our services
          </button>
        </div>
        <div className="bg-neutral-100/70 flex justify-evenly py-4 rounded-lg  ">
          <div className="text-center  border-r-4 border-gray-400 px-2">
            <span className="font-bold text-2xl text-zinc-700/80">24/7</span>
            <p className="capitalize text-sm  p-1.5 text-neutral-600">
              emergency services
            </p>
          </div>
          <div className="text-center  border-r-4 border-gray-400 px-2 ">
            <span className="font-bold text-2xl text-zinc-700/80">4.9</span>
            <p className="capitalize text-sm  p-1.5 text-neutral-600">
              average rating
            </p>
          </div>
          <div className="text-center   px-2 ">
            <span className="font-bold text-2xl text-zinc-700/80">150+</span>
            <p className="capitalize text-sm  p-1.5 text-neutral-600">
              Awards won
            </p>
          </div>
        </div>
      </div>
      <div>
        <Image
          src="/hero.webp"
          height={600}
          width={500}
          alt="Our Doctor at work"
          className="w-full"
        />
      </div>
    </section>
  );
}

export default Hero;
