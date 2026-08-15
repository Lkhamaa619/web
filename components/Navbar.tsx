import Link from "next/link";
import About from "@/app/About/page";
import Deals from "@/app/Deals/page";
const Navbar = () => {
  return (
    <div className="flex justify-around items-center">
      <div className="w-[100vw] h-[10vh] bg-grey-100 flex gap-4 items-center">
        <Link href={"/TechStore"} className="text-black text-xl">
          TechStore
        </Link>
        <Link
          href={"/About"}
          className="text-gray-500 hover:text-black text-sm"
        >
          About
        </Link>
        <Link
          href={"/Categories"}
          className="text-gray-500 hover:text-black text-sm"
        >
          Categories
        </Link>
        <Link
          href={"/Deals"}
          className="text-gray-500 hover:text-black text-sm"
        >
          Deals
        </Link>
        <Link href={"/Shop"} className="text-gray-500 hover:text-black text-sm">
          Shop
        </Link>
      </div>
      <div className="flex items-center w-60 border border-gray-300 rounded-full px-4 py-2 focus-within:border-black mt-15">
        <input
          type="text"
          placeholder="Search..."
          className="w-full outline-none text-sm"
        />
        <button className="text-gray-400 hover:text-black"></button>
      </div>
    </div>
  );
};
export default Navbar;
