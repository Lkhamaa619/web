const Footer = () => {
  return (
    <div className="px-24 py-12 w-full h-80 bg-gray-200 flex flex-col  items-center justify-center">
      <div className="flex justify-between w-full border-b border-gray-300 pb-12">
        <div className="flex flex-col gap-4">
          <h1 className="text-lg">TechStore</h1>
          <p className="text-md text-gray-500">
            Your trusted destination for premium electronics <br /> and tech
            accessories.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-lg">Shop</h1>
          <div className="flex flex-col gap-1 text-md text-gray-500">
            <ul>All Products</ul>
            <ul>New Arrivals</ul>
            <ul>Sales</ul>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-lg">Support</h1>
          <div className="flex flex-col gap-1 text-md text-gray-500">
            <ul>Contact Us</ul>
            <ul>Shipping info</ul>
            <ul>Returns</ul>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-lg">Company</h1>
          <div className="flex flex-col gap-1 text-md text-gray-500">
            <ul>About us </ul>
            <ul>Privacy Policy</ul>
            <ul>Terms of Service</ul>
          </div>
        </div>
      </div>
      <h1 className="mt-12 text-gray-600">
        © 2025 TechStore. All rights reserved.
      </h1>
    </div>
  );
};
export default Footer;
