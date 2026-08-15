import Image from "next/image";
const Card3 = () => {
  return (
    <div className="my-10">
      <div className=" text-base my-8">Featured Products</div>
      <div className="flex ">
      <div className="w-100 h-160  border border-gray-300 rounded-xl mx-5">
        <Image
          src="/chihevch.jpeg"
          alt=""
          width={1000}
          height={800}
          className="w-full h-[60%] object-cover rounded-t-xl"
        />
         <div className="p-4">
            <button className="text-xs font-bold bg-gray-200 rounded-full px-2 py-1 ">
            Audio
          </button>
          <p className="">Premium Wireless Headphones</p>
          <div className="flex gap-2"></div>
          <div className="flex gap-2"><p className="text-yellow-500">★ ★ ★ ★ ★ </p>
            <p>(4.8)</p></div>
         </div>
           <p className="text-2xl px-4 ">$299.99</p>
          <button className="bg-black text-white rounded-full w-full py-2 mt-16">
            Add to Cart
          </button>
      </div>
      <div className="w-100 h-160  border border-gray-300 rounded-xl mx-5">
        <Image
          src="/hi.jpeg"
          alt=""
          width={1000}
          height={800}
          className="w-full h-[60%] object-cover rounded-t-xl"
        />
         <div className="p-4">
            <button className="text-xs font-bold bg-gray-200 rounded-full px-2 py-1 ">
            Wearables
          </button>
          <p className="">Smart Fitness Watch Pro</p>
          <div className="flex gap-2"></div>
          <div className="flex gap-2"><p className="text-yellow-500">★ ★ ★ ★ ★ </p>
            <p>(4.6)</p></div>
         
         </div>
           <p className="text-2xl px-4">$399.99</p>
          <button className="bg-black text-white rounded-full w-full py-2 mt-16">
            Add to Cart
          </button>
      </div>
      <div className="w-100 h-160  border border-gray-300 rounded-xl mx-5">
        <Image
          src="/com.jpeg"
          alt=""
          width={1000}
          height={800}
          className="w-full h-[60%] object-cover rounded-t-xl"
        />
         <div className="p-4">
            <button className="text-xs font-bold bg-gray-200 rounded-full px-2 py-1 ">
            Computers
          </button>
          <p className="">Ultra-Thin Laptop</p>
          <div className="flex gap-2"></div>
          <div className="flex gap-2"><p className="text-yellow-500">★ ★ ★ ★ ★ </p>
            <p>(4.9)</p></div>
          
         </div>
           <p className="text-2xl px-4">$1299.99</p>
          <button className="bg-black text-white rounded-full w-full py-2 mt-16">
            Add to Cart
          </button>
      </div>
      <div className="w-100 h-160  border border-gray-300 rounded-xl mx-5">
        <Image
          src="/cam.jpeg"
          alt=""
          width={1000}
          height={800}
          className="w-full h-[60%] object-cover rounded-t-xl"
        />
         <div className="p-4">
            <button className="text-xs font-bold bg-gray-200 rounded-full px-2 py-1 ">
            Cameras
          </button>
          <p className=""> Professional DSLR Camera</p>
          <div className="flex gap-2"></div>
          <div className="flex gap-2"><p className="text-yellow-500">★ ★ ★ ★ ★ </p>
            <p>(4.7)</p></div>
          
         </div>
           <p className="text-2xl px-4">$1899.99</p>
          <button className="bg-black text-white rounded-full w-full py-2 mt-16">
            Add to Cart
          </button>
      </div>
      </div>
      <div className="flex my-8">
      <div className="w-100 h-160  border border-gray-300 rounded-xl mx-5">
        <Image
          src="/pho.jpeg"
          alt=""
          width={1000}
          height={800}
          className="w-full h-[60%] object-cover rounded-t-xl"
        />
         <div className="p-4">
            <button className="text-xs font-bold bg-gray-200 rounded-full px-2 py-1 ">
            Mobiles
          </button>
          <p className="">5G Smartphone</p>
          <div className="flex gap-2"></div>
          <p className="text-yellow-500">★ ★ ★ ★ ★ </p>
            <p>(4.5)</p>
         </div>
           <p className="text-2xl px-4">$899.99</p>
          <button className="bg-black text-white rounded-full w-full py-2 mt-16">
            Add to Cart
          </button>
      </div>
      <div className="w-100 h-160  border border-gray-300 rounded-xl mx-5">
        <Image
          src="/pad.jpeg"
          alt=""
          width={1000}
          height={800}
          className="w-full h-[60%] object-cover rounded-t-xl"
        />
         <div className="p-4">
            <button className="text-xs font-bold bg-gray-200 rounded-full px-2 py-1 ">
            Tablets
          </button>
          <p className="">Pro Tablet</p>
          <div className="flex gap-2"></div>
          <div className="flex gap-2"><p className="text-yellow-500">★ ★ ★ ★ ★ </p>
            <p>(4.4)</p></div>
          
         </div>
           <p className="text-2xl px-4">$799.99</p>
          <button className="bg-black text-white rounded-full w-full py-2 mt-16">
            Add to Cart
          </button>
      </div>
      </div>
    </div>
  );
};
export default Card3;
