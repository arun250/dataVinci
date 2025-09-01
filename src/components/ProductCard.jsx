import { useState } from "react";
import "./ProductCard.css";
import Navbar from "./Navbar/Navbar";

const ProductCard = () => {
  const [showInfo, setShowInfo] = useState(false);

  return (
      <>
      <Navbar/>
      </>
  );
};

export default ProductCard;
