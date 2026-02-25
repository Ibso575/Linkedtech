import { FaShoppingCart, FaHeart, FaBalanceScale } from "react-icons/fa";
import mouse from "../assets/mouse.png";
import speakerBlack from "../assets/speaker.png";
import keyboard from "../assets/keyboard.png";
import macbook from "../assets/laptop.png";
import headphone from "../assets/headphone.png";
import Speaker from "../assets/iphone-speaker.png";



const products = [
  {
    id: 1,
    name: "White Mouse",
    discount: "Get up to 10% off Today Only!",
    price: "$249.99",
    oldPrice: "$249.99",
    rating: 5,
    image: mouse,
    colors: ["white", "black", "blue"],
  },
  {
    id: 2,
    name: "Black iPhone Speaker",
    discount: "Get up to 20% off Today Only!",
    price: "$249.99",
    oldPrice: "$249.99",
    rating: 5,
    image: speakerBlack,
  },
  {
    id: 3,
    name: "iOS Keyboard",
    discount: "Get up to 50% off Today Only!",
    price: "$249.99",
    oldPrice: "$249.99",
    rating: 4,
    image: keyboard,
  },
  {
    id: 4,
    name: "Macbook Pro",
    discount: "Get up to 50% off Today Only!",
    price: "$2049.99",
    oldPrice: "$2499.99",
    rating: 5,
    image:macbook,
  },
  {
    id: 5,
    name: "Black Headphone",
    discount: "Get up to 50% off Today Only!",
    price: "$249.99",
    oldPrice: "$249.99",
    rating: 4,
    image: headphone,
  },
  {
    id: 6,
    name: "Red Drone Speaker",
    discount: "Get up to 50% off Today Only!",
    price: "$249.99",
    oldPrice: "$249.99",
    rating: 4,
    image: Speaker,
  },
];

export default function Products() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-6">
        <p className="text-center text-[#C72535] font-medium mb-1">New Products</p>
        <h2 className="text-center text-3xl font-bold mb-[90px]">Popular Products</h2>
        

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white filter hover:drop-shadow-[0_0_2em_#fb9461] transition shadow-md rounded-lg p-4 flex flex-col space-y-4 hover:shadow-lg transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-contain"
              />
              <p className="text-sm text-red-500 font-medium">
                {product.discount}
              </p>
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold text-black">
                  {product.price}
                </span>
                <span className="text-gray-400 line-through">
                  {product.oldPrice}
                </span>
              </div>
              {/* Rating */}
              <div className="flex space-x-1">
                {Array.from({ length: product.rating }).map((_, i) => (
                  <span key={i} className="text-red-500">★</span>
                ))}
                {Array.from({ length: 5 - product.rating }).map((_, i) => (
                  <span key={i} className="text-gray-300">★</span>
                ))}
              </div>
              {/* Color options */}
              {product.colors && (
                <div className="flex space-x-2 mt-2">
                  {product.colors.map((color, i) => (
                    <span
                      key={i}
                      className={`w-4 h-4 rounded-full border cursor-pointer`}
                      style={{ backgroundColor: color }}
                    ></span>
                  ))}
                </div>
              )}
              {/* Icons */}
              <div className="flex space-x-4 text-gray-600 mt-2">
                <FaShoppingCart className="cursor-pointer hover:text-blue-600" />
                <FaHeart className="cursor-pointer hover:text-red-500" />
                <FaBalanceScale className="cursor-pointer hover:text-green-600" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
