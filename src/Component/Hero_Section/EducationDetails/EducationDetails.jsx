import React from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";

const EducationDetails = () => {
  const { id } = useParams();       
  const location = useLocation();    
  const navigate = useNavigate();

  const edu = location.state;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{edu?.name || `Education ID: ${id}`}</h2>
      <p>Type: {edu?.type}</p>
      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );
};

export default EducationDetails;
