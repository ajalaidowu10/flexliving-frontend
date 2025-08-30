import React from "react";

const PropertyReview = ({ review }) => {
  return (
    <div>
      <h4>Property Reviews (Only Approve)</h4>
      {review && review.approved ? (
        <ul className="list-group">
          <li key={review.id} className="list-group-item list-group-item-action"> 
            <strong>{review.propertyName}</strong>  ({review.channel}) – ⭐ {review.rating}
            <p>{review.comment}</p>
          </li>
        </ul>
      ) : (
        <p className="text-danger">Select an Approved property to see its reviews</p>
      )}
    </div>
  );
};

export default PropertyReview;
