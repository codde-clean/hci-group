import Link from "next/link";
import { Stethoscope, Menu } from "lucide-react";
function Header() {
  return (
    <nav className="flex justify-between px-4 md:px-6 lg:px-8 bg-zinc-50 dark:bg-zinc-800 items-center py-3 h-24 transition-all">
      <div className="text-green-800 items-center text-2xl text-bold uppercase flex gap-2">
        <Stethoscope className="text-2xl" />
        <p>
          Dak<span className="text-red-300">tari</span>
        </p>
      </div>

      <div className="hidden md:flex gap-6 p-4 text-zinc-600 dark:text-zinc-200">
        <div>
          <Link href="#">Home</Link>
        </div>
        <div>
          <Link href="#">About</Link>
        </div>
        <div>
          {" "}
          <Link href="#">Doctors</Link>
        </div>
        <div>
          {" "}
          <Link href="#">Services</Link>
        </div>
        <div>
          {" "}
          <Link href="#">Blog</Link>
        </div>
        <div>
          {" "}
          <Link href="#">Contact</Link>
        </div>
      </div>
      <div>
        <button className="bg-green-600 px-8 py-2 rounded-2xl hidden md:block">
          Login
        </button>
      </div>
      <button className="md:hidden">
        <Menu />
      </button>
    </nav>
  );
}

export default Header;
