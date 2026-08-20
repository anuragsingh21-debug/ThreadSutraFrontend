import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL se category aur search read karo
  const category = searchParams.get("category") || "All";
  const urlSearch = searchParams.get("search") || "";

  const [sort, setSort] = useState("default");

  // Search input ke liye URL wali value use hogi
  const search = urlSearch;

  const categories = [
    "All",
    "Banarasi Raw Silk",
    "Handloom Mashru Katan",
    "Banarasi Korasilk",
  ];

  // CATEGORY
  const handleCategory = (item) => {
    if (item === "All") {
      setSearchParams({});
    } else {
      setSearchParams({
        category: item,
      });
    }
  };

  // SEARCH
  const handleSearch = (e) => {
    const value = e.target.value;

    if (value.trim() === "") {
      // Search empty -> sirf category rahegi
      if (category === "All") {
        setSearchParams({});
      } else {
        setSearchParams({
          category: category,
        });
      }
    } else {
      // Search ke saath category All
      setSearchParams({
        search: value,
      });
    }
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // CATEGORY FILTER
    if (category !== "All") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    // SEARCH FILTER
    if (search.trim() !== "") {
      const searchText = search.toLowerCase().trim();

      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(searchText) ||
          product.category.toLowerCase().includes(searchText) ||
          product.description.toLowerCase().includes(searchText)
      );
    }

    // SORT
    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [category, search, sort]);

  return (
    <main className="bg-[#faf6f1] min-h-screen">

      {/* HEADER */}

      <section className="bg-white py-4 px-6">
        <div className="max-w-7xl mx-auto text-center">

          <p className="text-sm tracking-[0.3em] text-[#9b3d5c] font-medium">
            OUR COLLECTION
          </p>

          <h1 className="mt-3 font-serif text-5xl md:text-6xl text-[#332525]">
            Shop Sarees
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-gray-600">
            Discover our carefully curated collection of
            elegant handloom and Banarasi sarees. 
          </p>

        </div>
      </section>


      {/* FILTERS */}

      <section className="px-6 pt-10">

        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col lg:flex-row gap-5 justify-between">

            {/* SEARCH */}

            <input
              type="text"
              placeholder="Search sarees..."
              value={search}
              onChange={handleSearch}
              className="w-full lg:w-80 px-5 py-3 rounded-full border border-gray-200 bg-white outline-none focus:border-[#9b3d5c]"
            />


            {/* CATEGORIES */}

            <div className="flex flex-wrap gap-3">

              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => handleCategory(item)}
                  className={`px-5 py-3 rounded-full text-sm transition ${
                    category === item && search === ""
                      ? "bg-[#9b3d5c] text-white"
                      : "bg-white text-gray-600 hover:bg-[#f5e6ea]"
                  }`}
                >
                  {item}
                </button>
              ))}

            </div>


            {/* SORT */}

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-5 py-3 rounded-full border border-gray-200 bg-white outline-none cursor-pointer"
            >
              <option value="default">
                Sort By
              </option>

              <option value="low">
                Price: Low to High
              </option>

              <option value="high">
                Price: High to Low
              </option>
            </select>

          </div>

        </div>

      </section>


      {/* PRODUCTS */}

      <section className="px-6 py-6">

        <div className="max-w-7xl mx-auto">

          <div className="flex justify-between items-center mb-8">

            <p className="text-gray-600">
              {search
                ? `Search results for "${search}" — ${filteredProducts.length} Sarees`
                : `Showing ${filteredProducts.length} Sarees`}
            </p>

          </div>


          {filteredProducts.length > 0 ? (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}

            </div>

          ) : (

            <div className="text-center py-24">

              <h2 className="font-serif text-3xl text-[#332525]">
                No Sarees Found
              </h2>

              <p className="mt-3 text-gray-600">
                No sarees match your search.
              </p>

              <button
                onClick={() => {
                  setSort("default");
                  setSearchParams({});
                }}
                className="mt-6 bg-[#9b3d5c] text-white px-7 py-3 rounded-full"
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>

      </section>

    </main>
  );
}

export default Shop;