import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>A naprendszer bolygói</h1>

      <button onClick={() => navigate("/bolygotorles")}>
        Égitest törlése
      </button>

      <button onClick={() => navigate("/hozzaadas")}>
        Új égitest rögzítése
      </button>
    </div>
  );
}

export default Home;