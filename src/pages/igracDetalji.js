import React from "react";
import { useParams, Link } from "react-router-dom";
import igraci from "../data/igraci";
import { StickyNavbar } from "../components/navbar";
import { FooterWithLogo } from "../components/footer";

const IgracDetalji = () => {
  const { id } = useParams();
  const igrac = igraci.find((player) => player.id === parseInt(id));

  if (!igrac) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-700">
          Igrač nije pronađen
        </h2>
        <Link
          to="/igraci"
          className="mt-4 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
        >
          Nazad na listu igrača
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <StickyNavbar />

      <div className="max-w-5xl mx-auto p-6">
        {/* Ime i osnovni podaci */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 bg-white p-6 rounded-2xl shadow-lg">
          <img
            src={require(`../slike/${igrac.slika}`)}
            alt={igrac.ime}
            className="w-48 h-60 object-cover rounded-lg"
          />
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2 text-blue-gray-800">
              {igrac.ime}
            </h1>
            <p className="text-gray-600 mb-1">
              <span className="font-semibold">Pozicija:</span> {igrac.pozicija}
            </p>
            <p className="text-gray-600 mb-1">
              <span className="font-semibold">Datum rođenja:</span>{" "}
              {igrac.datum_rodjenja}
            </p>
            <p className="text-gray-600 mb-1">
              <span className="font-semibold">Mesto rođenja:</span>{" "}
              {igrac.mesto_rodjenja}
            </p>
            <p className="text-gray-600 mb-1">
              <span className="font-semibold">Visina:</span> {igrac.visina} m
            </p>
            <p className="text-gray-600 mb-1">
              <span className="font-semibold">Vrednost:</span> {igrac.vrednost}
            </p>
          </div>
        </div>

        {/* Biografija */}
        <div className="bg-white p-6 mt-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-blue-gray-800">
            Biografija
          </h2>
          <p className="text-gray-700">{igrac.biografija}</p>
        </div>

        {/* Klubovi */}
        {igrac.klubovi && igrac.klubovi.length > 0 && (
          <div className="bg-white p-6 mt-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-blue-gray-800">
              Klubovi
            </h2>
            <ul className="list-disc list-inside text-gray-700">
              {igrac.klubovi.map((klub, index) => (
                <li key={index}>
                  {klub.ime} ({klub.od} - {klub.do})
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Statistika */}
        {igrac.statistika && (
          <div className="bg-white p-6 mt-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-blue-gray-800">
              Statistika
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-gray-700">
              {igrac.pozicija === "golman" ? (
                <>
                  <div>
                    <span className="font-semibold">Utakmice:</span>{" "}
                    {igrac.statistika.utakmice}
                  </div>
                  <div>
                    <span className="font-semibold">Odbrane:</span>{" "}
                    {igrac.statistika.odbrane}
                  </div>
                  <div>
                    <span className="font-semibold">Clean Sheets:</span>{" "}
                    {igrac.statistika.cleanSheets}
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <span className="font-semibold">Utakmice:</span>{" "}
                    {igrac.statistika.utakmice}
                  </div>
                  <div>
                    <span className="font-semibold">Golovi:</span>{" "}
                    {igrac.statistika.golovi}
                  </div>
                  <div>
                    <span className="font-semibold">Asistencije:</span>{" "}
                    {igrac.statistika.asistencije}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Trofeji */}
        {igrac.trofeji && igrac.trofeji.length > 0 && (
          <div className="bg-white p-6 mt-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-blue-gray-800">
              Trofeji
            </h2>
            <ul className="list-disc list-inside text-gray-700">
              {igrac.trofeji.map((trofej, index) => (
                <li key={index}>{trofej}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6">
          <Link
            to="/igraci"
            className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            Nazad na listu igrača
          </Link>
        </div>
      </div>

      <FooterWithLogo />
    </div>
  );
};

export default IgracDetalji;