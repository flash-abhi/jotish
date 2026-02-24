import { useEffect, useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// Fix marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

function Map() {
  const [employees, setEmployees] = useState([]);

  // Simple city coordinates (sample mapping)
  const cityCoordinates = {
    Tokyo: [35.6762, 139.6503],
    London: [51.5072, -0.1276],
    Edinburgh: [55.9533, -3.1883],
    NewYork: [40.7128, -74.006],
    SanFrancisco: [37.7749, -122.4194],
    Singapore: [1.3521, 103.8198],
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post(
          "https://backend.jotish.in/backend_dev/gettabledata.php",
          {
            username: "test",
            password: "123456",
          }
        );

        const data = response.data.TABLE_DATA.data;

        const formatted = data.map((emp) => ({
          name: emp[0],
          city: emp[2].replace(/\s/g, ""),
        }));

        setEmployees(formatted);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  return (
    <>

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-100 p-8">
        <h1 className="text-4xl font-bold text-center text-green-600 mb-8">
          Employee Location Map
        </h1>

        <div className="bg-white/70 backdrop-blur-lg border border-green-100 
        rounded-3xl shadow-2xl p-6 max-w-6xl mx-auto">

          <MapContainer
            center={[20, 0]}
            zoom={2}
            style={{ height: "500px", width: "100%" }}
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {employees.map((emp, index) => {
              const coords = cityCoordinates[emp.city];
              if (!coords) return null;

              return (
                <Marker key={index} position={coords}>
                  <Popup>
                    <strong>{emp.name}</strong>
                    <br />
                    {emp.city}
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>
      </div>
    </>
  );
}

export default Map;