import { useState } from "react";
import "./ProductPage.css";
import sit from "../../assets/sit.png"
import honey from "../../assets/honey.png"
import bottles from "../../assets/bottles.png"
import main from "../../assets/main.png"
import spoon from "../../assets/spoon.png"
import man from "../../assets/man.png"
import handhoney from "../../assets/handhoney.png"
import orange from "../../assets/orange.png"
const ProductPage = () => {
  const [showInfo, setShowInfo] = useState(false);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="product-page">
      {/* Left Section - Gallery */}
      <div className="gallery">
        <div className="main-image">
          <img
            src={main}
            alt="Manuka Honey"
          />
        </div>

        <div className="thumbnailsContainer">
          <img src={spoon} alt="thumb2" />
          <img src={bottles} alt="thumb3"/>
          <img src={man} alt="thumb4"/>
          <img src={handhoney} alt="thumb5" />
          <img src={orange} alt="thumb5" />
          <img src={sit} alt="thumb1" />
          <img src={honey} alt="thumb5" />
     
        </div>
      </div>

      {/* Right Section - Details */}
      <div className="details">
        <h1>Manuka Honey</h1>
        <p className="rating">UMF<sup>™</sup> 24+</p>
        <p className="rating">MGO 1122+</p>

        {/* Expandable Info */}
        <button className="info-btn" onClick={() => setShowInfo(!showInfo)}>
          ❓ What is UMF and MGO?
        </button>

        {showInfo && (
          <div className="info-box">
            <p>
              <strong>UMF</strong> is the strength and purity rating of Manuka honey.
            </p>
            <p>
              <strong>MGO</strong> is the key natural compound that gives Manuka honey its antibacterial strength.
            </p>
            <button className="close-btn" onClick={() => setShowInfo(false)}>
              Close
            </button>
          </div>
        )}

        {/* Reviews */}
        <p className="reviews">⭐ 825 Reviews</p>

        {/* Payment Options */}
        <div className="payment-options">
          <button className="payment-btn active">One-time purchase $55.88 USD</button>
          <button className="payment-btn">Subscribe & Save 20% - $44.70 USD</button>
        </div>

        {/* Quantity Selector */}
        <div className="quantity">
          <button onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}>-</button>
          <span>{quantity}</span>
          <button onClick={() => setQuantity(quantity + 1)}>+</button>
        </div>

        {/* Add to Cart */}
        <button className="add-cart">ADD TO CART</button>

        {/* Bundle */}
        <div className="bundle">
          <h3>Beauty Bundle</h3>
          <p>
            <s>$478.75 USD</s> $430.88 USD <span className="save">Save 10%</span>
          </p>
          <button className="bundle-btn">ADD BUNDLE TO CART</button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
