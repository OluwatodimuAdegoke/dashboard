import React, { Component, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const BreweryDetail = () => {
  let params = useParams();
  const [brewery, setBrewery] = useState(null);

  useEffect(() => {
    const getDetail = async () => {
      const response = await fetch(
        `https://api.openbrewerydb.org/v1/breweries/${params.id}`
      );
      const data = await response.json();
      setBrewery(data);
    };
    getDetail();
  }, [params.id]);

  return (
    <div className="p-4 bg-gray-500 rounded-md text-left">
      <h2 className="text-4xl font-bold">{brewery && brewery.name} 🍺</h2>
      <p className="text-2xl">
        <strong>City:</strong> {brewery && brewery.city} 🏙️
      </p>
      <p className="text-2xl">
        <strong>State:</strong> {brewery && brewery.state} 🗺️
      </p>
      <p className="text-2xl">
        <strong>Country:</strong> {brewery && brewery.country} 🌍
      </p>
      <p className="text-2xl">
        <strong>Type:</strong> {brewery && brewery.brewery_type} 🏭
      </p>
      <p className="text-2xl">
        <strong>Phone:</strong> {brewery && brewery.phone} 📞
      </p>
      <p className="text-2xl">
        <strong>Street:</strong> {brewery && brewery.street} 🛣
      </p>
      <p className="text-2xl">
        <strong>Website: </strong>
        {brewery && brewery.website_url ? (
          <a
            href={brewery.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-100 "
          >
            🌐
          </a>
        ) : (
          "N/A"
        )}
      </p>
      ️
    </div>
  );
};

export default BreweryDetail;
