// src/pages/AddProduct.jsx
import React, { useState } from "react";
import { useAddProductMutation, useGetProductsQuery } from "../../ReduxQuery/API/Productapi";
import toast from "react-hot-toast";
import {assets} from "../../assets/assets"

const AddProduct = () => {
  const [addProduct] = useAddProductMutation();

  const [files, setFiles] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Earphone");
  const [price, setPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("price", price);
    formData.append("offerPrice", offerPrice);

    files.forEach((file) => formData.append("images", file));

    try {
      const response = await addProduct(formData).unwrap();

      toast.success(response.message);

      setFiles([]);
      setName("");
      setDescription("");
      setPrice("");
      setOfferPrice("");
    } catch (error) {
      toast.error(error?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="flex justify-center py-10">
      <form onSubmit={handleSubmit} className="space-y-5 max-w-lg w-full px-5">

        {/* IMAGE UPLOAD */}
        <div>
          <p className="font-medium">Product Image</p>
          <div className="flex gap-3 mt-2 flex-wrap">

            {[...Array(4)].map((_, index) => (
              <label key={index} className="cursor-pointer block">
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    const updated = [...files];
                    updated[index] = e.target.files[0];
                    setFiles(updated);
                  }}
                />

                <div className="w-24 h-24 border border-gray-300 flex items-center justify-center rounded overflow-hidden">

                  {files[index] ? (
                    <img
                      src={URL.createObjectURL(files[index])}
                      alt="product"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={assets.upload_area}
                      alt="upload"
                      className="w-full h-full object-cover opacity-60"
                    />
                  )}

                </div>
              </label>
            ))}

          </div>
        </div>

        {/* NAME */}
        <div className="flex flex-col gap-1">
          <label>Product Name</label>
          <input
            type="text"
            className="border px-3 py-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* DESCRIPTION */}
        <div className="flex flex-col gap-1">
          <label>Product Description</label>
          <textarea
            rows="3"
            className="border px-3 py-2"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
        </div>

        {/* CATEGORY / PRICE / OFFER */}
        <div className="flex gap-5 flex-wrap">
          <div className="flex flex-col">
            <label>Category</label>
            <select
              className="border px-3 py-2"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Earphone">Earphone</option>
              <option value="Headphone">Headphone</option>
              <option value="Watch">Watch</option>
              <option value="Smartphone">Smartphone</option>
              <option value="Laptop">Laptop</option>
              <option value="Camera">Camera</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label>Price</label>
            <input
              type="number"
              className="border px-3 py-2"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col">
            <label>Offer Price</label>
            <input
              type="number"
              className="border px-3 py-2"
              value={offerPrice}
              onChange={(e) => setOfferPrice(e.target.value)}
              required
            />
          </div>
        </div>

        <button className="bg-blue-600 text-white px-8 py-2 rounded">
          ADD
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
