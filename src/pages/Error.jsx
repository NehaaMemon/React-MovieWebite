import { useNavigate } from "react-router-dom";

export const Error = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="error-page">
      <h1>404</h1>
      <h2>Oops! This Scene is Missing</h2>
      <p>The page you are looking for might have been removed or is temporarily unavailable.</p>

      <div className="error-actions">
        <button className="btn-error" onClick={() => navigate("/")}>Go Home</button>
        <button className="btn-error" style={{marginLeft: "15px", background: "#333"}} onClick={handleGoBack}>
          Back Page
        </button>
      </div>
    </div>
  );
};
