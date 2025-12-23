import TShirt from "../assets/products/tshirt-black.png";
import Jeans from "../assets/products/jeans.png";
import Shirt from "../assets/products/shirt-check.png";
import OrangeTshirt from "../assets/products/tshirt-orange.png";

export const newArrivals = [
  {
    id: 1,
    name: "T-shirt with Tape Details",
    image: TShirt,
    rating: 4.5,
    price: 120,
  },
  {
    id: 2,
    name: "Skinny Fit Jeans",
    image: Jeans,
    rating: 3.5,
    price: 240,
    oldPrice: 260,
    discount: "-20%",
  },
  {
    id: 3,
    name: "Checkered Shirt",
    image: Shirt,
    rating: 4.5,
    price: 180,
  },
  {
    id: 4,
    name: "Sleeve Striped T-shirt",
    image: OrangeTshirt,
    rating: 4.5,
    price: 130,
    oldPrice: 160,
    discount: "-30%",
  },
];
