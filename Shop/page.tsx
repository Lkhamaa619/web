import Navbar from "@/components/Navbar";
import Categories from "@/app/Categories/page";
import About from "@/app/About/page";
import Card1 from "@/components/Card1";
import Card2 from "@/components/Card2";
export default function Home() {
  return (
    <div>
      <Navbar />
      <Card1/>
      <Card2/>
    </div>
  );
}
