import React from "react";

const PropertyList = ({ properties, onSelect }) => {
  return (
    <div>
      <h4>Property Listing</h4>
      <ul className="list-group">
        {properties.map((property) => (
          <li
            key={property.id}
            className="list-group-item list-group-item-action"
            style={{ cursor: "pointer" }}
            onClick={() => onSelect(property)}
          >
            <strong>{property.propertyName}</strong> ({property.channel}) – ⭐ {property.rating}
			<span className="ms-5">
                {property.approved ? '✅' : '❌'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PropertyList;
