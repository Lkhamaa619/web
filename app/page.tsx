import Navbar from "@/components/Navbar";
import Card1 from "@/components/Card1";
import Card2 from "@/components/Card2";
import Card3 from "@/components/Card3";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <div className="mx-6">
      <Navbar />
        <Card1/>
        <Card2/>
        <Card3/>
        <Footer/>
      </div>
  );
}
