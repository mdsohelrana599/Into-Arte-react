import React, { useState } from "react";
import useProduct from "../Hooks/useProductCard";
import ProductCard from "../Components/ProductCard";

const Products = () => {
  const [search, setSearch] = useState("");
  const { product } = useProduct();
  const term = search.trim().toLocaleLowerCase();
  const searchProduct = term
    ? product.filter((products) =>
        products.name.toLocaleLowerCase().includes(term)
      )
    : product;
  

  return (
    <div>
      <div className="flex justify-between items-center py-5">
        <h1 className="text-lg md:text-3xl font-semibold">
          Feature Product{" "}
          <span className="text-[10px] md:text-sm text-gray-400">
            ({searchProduct.length}) Product Found
          </span>
        </h1>

        <label>
          <input
            className="text-sm md:text-lg"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            placeholder=" Search Products..."
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {searchProduct.map((products) => (
          <ProductCard key={products.id} products={products}></ProductCard>
        ))}
      </div>
    </div>
  );
};

export default Products;
