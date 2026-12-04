import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <h1>A naprendszer bolygói</h1>

      <div className="home_button">

      <button onClick={() => navigate("/bolygotorles")}>
        Égitest törlése
      </button>

      <button onClick={() => navigate("/hozzaadas")}>
        Új égitest rögzítése
      </button>
      
      </div>
    </div>
  );
}

export default Home;