
import { useState, useEffect } from "react";

function Bolygok() {
    const [bolygok, setBolygok] = useState([]);
    
    useEffect(() => {
        fetch("http://localhost:3000/api/bolygok")
          .then((res) => res.json())
          .then((data) => setBolygok(data))
          .catch((err) => console.error(err));
      }, []);

    return (
      <div>
        <h1>Az égitestek</h1>
        
      </div>
    );
  }
  
  export default Bolygok;