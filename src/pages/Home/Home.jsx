
import homeImage from "../../assets/home.jpg";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main
  className="relative min-h-[calc(100vh-80px)] flex items-center justify-center text-center bg-center bg-no-repeat bg-cover"
  style={{ backgroundImage: `url(${homeImage})` }}
>
      <div className="absolute inset-0 hero-scrim pointer-events-none"></div>
      <div className="absolute z-10 left-[10%] top-[25%] max-w-xl flex flex-col items-start flex-col gap-5">
        <div className="flex items-center gap-2.5 ">
         <span className="text-thara-gold text-6xl">✥</span>
  <h1 className="font-serif text-5xl lg:text-6xl font-medium tracking-[0.24em] text-[#F3EBDD] uppercase">
  THARA
</h1>
</div>
<p className="font-['Allura'] text-2xl font-light text-[#F3EBDD]">
  Every city holds a story
</p>
<p className="font-sans italic font-light text-[15px] lg:text-[16px]text-[#F3EBDD]">
 Unlock the Stories of Palestine
</p>
<Link
  to="/cities"
  className="inline-flex items-center gap-3 px-8 py-3 rounded-full bg-[#2F4A3A] border border-[#C9993F] text-[#F3EBDD] hover:bg-[#253B2E] transition duration-300"
>
  <span>Start Exploring</span>
  <span className="text-[#C9993F]">→</span>
</Link>

</div>
    </main>
  );
}

export default Home;
