
import Contact from "@/components/Contact";
import Appointments from "@/components/Appointment";
export default function HomePage() {
  return (
    <div className=" bg-zinc-50 font-sans dark:bg-black">
    <Contact/>
      <main className="px-4 md:px-6 ">
<Appointments />
      </main>
      
    </div>
  );
}
