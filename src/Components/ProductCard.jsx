import React from "react";
import { Link } from "react-router";




const ProductCard = ({ products }) => {
 const {id, name, image, category}= products
  return (
    <>
      <div className="card bg-base-100 hover:shadow-2xl p-4 border hover:scale-105 duration-300 transition ease-in-out">
        <figure className="h-48 overflow-hidden">
          <img className="w-full object-cover"
            src={image}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{name}</h2>
          <p>
           {category}
          </p>
          <div className="card-actions justify-end">
            <Link to={`/products/${id}`} className="btn btn-outline">View Details</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
