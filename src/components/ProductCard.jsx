import { useState, useEffect } from 'react';
import { FiShoppingCart } from 'react-icons/fi';

// ProductCard — matches Miniture exactly:
// - Square image with secondary image that fades in on hover (image toggling)
// - Star rating badge top-left (white pill)
// - Sale badge top-left (red pill, replaces rating if both)
// - Rounded cart button bottom-right, slides up on hover
// - Product name + price below image
const ProductCard = ({ product }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group flex flex-col leading-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Image area ── */}
      <div className="relative overflow-hidden rounded-[10px] aspect-square bg-gray-100">

        {/* Primary image */}
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Secondary image — fades in on hover (image toggling) */}
        {product.image2 && (
          <img
            src={product.image2}
            alt={product.name}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out ${
              hovered ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Rating badge — top-left */}
        {product.rating && !product.badge && (
          <div className="absolute top-3 left-3 z-10 bg-white rounded-full px-2 py-1 flex items-center gap-1 text-xs font-medium shadow-sm leading-none">
            <svg viewBox="0 0 16 16" fill="#FFA832" className="w-3 h-3 shrink-0">
              <path d="M8 0L9.889 5.813H16L11.056 9.406L12.945 15.218L8 11.625L3.056 15.218L4.944 9.405L0 5.812H6.111L8 0Z" />
            </svg>
            <span>{product.rating.toFixed(1)}</span>
          </div>
        )}

        {/* Sale badge — top-left */}
        {product.badge && (
          <div className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-medium px-2.5 py-1 rounded-full leading-none">
            {product.badge}
          </div>
        )}

        {/* Cart button — bottom-right, slides up on hover */}
        <div className={`absolute bottom-3 right-3 z-10 transition-all duration-300 ease-out ${
          hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}>
          <button
            className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
            aria-label={`Add ${product.name} to cart`}
          >
            <FiShoppingCart className="w-4 h-4 text-gray-900" />
          </button>
        </div>
      </div>

      {/* ── Info ── */}
      <div className="mt-3 flex flex-col gap-1.5">
        <p className="text-sm font-medium leading-tight line-clamp-2 text-gray-900">
          {product.name}
        </p>
        <div className="flex items-center gap-2">
          {product.originalPrice ? (
            <>
              <span className="text-sm font-semibold text-red-500">${product.price}</span>
              <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
            </>
          ) : (
            <span className="text-sm font-semibold text-gray-900">${product.price}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
