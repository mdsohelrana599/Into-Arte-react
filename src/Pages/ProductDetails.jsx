import React from "react";
import { useParams } from "react-router";
import useProduct from "../Hooks/useProductCard";

const ProductDetails = () => {
  const { id } = useParams();
  const { product, loading, error } = useProduct();
  const products = product.find((p) => String(p.id) === id);

  if (loading) {
    return <h1>Loading....</h1>;
  }
  const { price, name, image, category, description } = products || {};

  const handeAddToWishList = () => {
    const existingList = JSON.parse(localStorage.getItem("wishlist"));
    let updatedList = [];
    if (existingList) {
        const isDuplicate = existingList.some(p => p.id === products.id)

        if(isDuplicate) return alert('Sorry Vai')
      updatedList = [...existingList, products];
    } else {
      updatedList.push(products)
    }
    localStorage.setItem('wishlist', JSON.stringify(updatedList))
  };

  return (
    <div className="w-2/3 mx-auto bg-base-100 rounded-md hover:shadow-lg p-3 border ">
      <figure className="h-48 md:h-84 overflow-hidden rounded-md ">
        <img className="w-full object-cover " src={image} alt="Shoes" />
      </figure>
      <div className="p-4">
        <div className="flex justify-between items-center">
          <h2 className="card-title">{name}</h2>
          <p className="">Price: ${price}</p>
        </div>
        <p className="text-xl mt-3">{category}</p>

        <p className="mt-2 text-sm">{description}</p>
        <div className="card-actions justify-end">
          <button onClick={handeAddToWishList} className="btn btn-outline mt-5">
            Add To Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
