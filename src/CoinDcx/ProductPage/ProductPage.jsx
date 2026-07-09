import React, { useEffect, useRef, useState } from "react";
import { SearchBar } from "../SearchBar/SearchBar";
import { API_STATE } from "../constants";

const API_URL = "https://dummyjson/products/search";
const MAX_RETRY = 3;

const Product = ({ product }) => {
  if (!product) return null;
  return (
    <div>
      <img alt={product?.title} src={product?.thumbnail} />
      <div>{product?.title}</div>
      <div>{product?.description}</div>
    </div>
  );
};

const ProductPage = () => {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState(null);
  const [apiState, setApiState] = useState(null);
  const retryCount = useRef(0);
  const handleChange = (value) => {
    setSearch(value.trim());
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch(API_URL_WITH_QUERY, { signal });
      // Retry only for 500
      if (res.status === 500) {
        throw new Error("Internal Server Error");
      }
      // Handle other non-success status codes without retry
      if (!res.ok) {
        setApiState(API_STATE.ERROR);
        return;
      }
      const data = await res.json();
      setProducts(data.products);
      setApiState(API_STATE.SUCCESS);
      retryCount.current = 0;
    } catch (err) {
      // Retry only if we threw because of a 500
      if (
        err.message === "Internal Server Error" &&
        retryCount.current < MAX_RETRY
      ) {
        retryCount.current += 1;
        return fetchProducts();
      }
      setApiState(API_STATE.ERROR);
    }
  };

  useEffect(() => {
    const abortController = new AbortController();
    fetchProducts(search, abortController.signal);
    return () => {
      abortController.abort();
    };
  }, [search]);

  return (
    <div>
      <SearchBar onChange={handleChange} />
      {apiState === API_STATE.SUCCESS && (
        <div>
          {products?.length > 0 ? (
            products?.map((product) => {
              return <Product product={product} key={product?.id} />;
            })
          ) : (
            <div>No Results</div>
          )}
        </div>
      )}
      {apiState === API_STATE.PENDING && <div>Loading...</div>}
    </div>
  );
};

export default ProductPage;
