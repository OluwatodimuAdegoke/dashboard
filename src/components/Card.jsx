import React from "react";

const Card = ({ brew }) => {
  return (
    <div className="p-2 bg-gray-500 rounded-md text-start ">
      <h2>
        <h2 className="font-bold">Name: </h2>
        {brew.name}
      </h2>
      <p className="font-bold">Type: {brew.brewery_type}</p>
      <p className="font-bold">
        Address: {brew.street}, {brew.postal}
        {brew.city}, {brew.country}
      </p>
    </div>
  );
};

export default Card;
