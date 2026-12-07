import { useState, useEffect } from "react";
import "./App.css";
import { getDestinatii, postDestinatie, patchVizitat } from "./api/destinatii.js";
import { getNevizitate, totalZile } from "./utils/destinatii.js";
import ListaDestinatii from "./components/ListaDestinatii.jsx";
import FormularDestinatie from "./components/FormularDestinatie.jsx";
import Cautare from "./components/Cautare.jsx";
import Rezumat from "./components/Rezumat.jsx";
import PanouStatistici from "./components/PanouStatistici.jsx";

export default function App() {
  const [destinatii, setDestinatii] = useState([]);
  const [filtru, setFiltru] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    getDestinatii()
      .then((data) => {
        setDestinatii(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleToggleVizitat = async (id) => {
    const dest = destinatii.find((d) => d.id === id);
    if (!dest) return;
    try {
      const updated = await patchVizitat(id, !dest.vizitat);
      setDestinatii((prev) =>
        prev.map((d) => (d.id === id ? updated : d))
      );
      setActionError("");
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleAdaugaDestinatie = async (nouaDestinatie) => {
    const adaugata = await postDestinatie(nouaDestinatie);
    setDestinatii((prev) => [...prev, adaugata]);
    setActionError("");
    return adaugata;
  };

  const destinatiiFiltrate = destinatii.filter((d) =>
    d.oras.toLowerCase().includes(filtru.toLowerCase())
  );

  const nevizitate = getNevizitate(destinatii).length;
  const zile = totalZile(destinatii);

  return (
    <div className="container">
      <h1>City Explorer</h1>

      {loading && <p className="info">Se încarcă destinațiile...</p>}
      {error && <p className="error">Eroare: {error}</p>}

      {!loading && !error && (
        <>
          <Rezumat total={destinatii.length} nevizitate={nevizitate} zile={zile} />
          <PanouStatistici />
          {actionError && <p className="error">{actionError}</p>}
          <Cautare filtru={filtru} setFiltru={setFiltru} />
          <ListaDestinatii destinatii={destinatiiFiltrate} onToggle={handleToggleVizitat} />
          <FormularDestinatie onAdauga={handleAdaugaDestinatie} />
        </>
      )}
    </div>
  );
}