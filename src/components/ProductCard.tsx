import React from "react";
import Button from "./button";

interface ProductCardProps {
  imageUrl: string;
  title: string;
  description: string;
  price: number;
  onAddToCart: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  imageUrl,
  title,
  description,
  price,
  onAddToCart,
}) => {
  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden flex flex-col transition hover:shadow-xl">
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-52 object-cover"
      />
      
      <div className="p-4 flex flex-col flex-1">
        <h2 className="text-lg font-bold mb-1">{title}</h2>
        <p className="text-gray-600 text-sm mb-3 flex-1">{description}</p>
        
        <p className="text-base font-semibold text-blue-600 mb-3">
          ${price.toFixed(2)}
        </p>

        <Button
          onClick={onAddToCart}
          variant="primary"
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-md py-2"
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
