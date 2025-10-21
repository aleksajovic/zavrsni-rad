import { useParams, useNavigate } from "react-router-dom";
import igraci from "../data/igraci";
import { StickyNavbar } from "../components/navbar";
import { FooterWithLogo } from "../components/footer";

const JedanIgrac = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const igrac = igraci.find((igrac) => igrac.id === parseInt(id));

    if (!igrac) {
        return (
            <div className="flex flex-col min-h-screen">
                <StickyNavbar />
                <div className="flex-grow flex flex-col items-center justify-center py-20 bg-gray-100">
                    <h1 className="text-3xl font-bold text-gray-800 mb-4">Igrač nije pronađen</h1>
                    <button
                        onClick={() => navigate(-1)}
                        className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
                    >
                        Vrati se nazad
                    </button>
                </div>
                <FooterWithLogo />
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen">
            <StickyNavbar />
            <div className="flex-grow flex justify-center items-center py-12 bg-gray-100">
                <div className="bg-white rounded-xl shadow-lg p-8 max-w-4xl">
                    <div className="flex flex-col sm:flex-row gap-8 items-center">
                        {/* Slika igrača */}
                        <img
                            src={require(`../slike/${igrac.slika}`)}
                            alt={igrac.ime}
                            className="w-48 h-48 object-contain bg-gray-100 rounded-md"
                        />
                        {/* Podaci o igraču */}
                        <div className="flex flex-col">
                            <h1 className="text-2xl font-bold text-blue-gray-800 mb-4">{igrac.ime}</h1>
                            <p className="text-sm text-gray-600">
                                <strong>Pozicija:</strong> {igrac.pozicija}
                            </p>
                            <p className="text-sm text-gray-600">
                                <strong>Visina:</strong> {igrac.visina}
                            </p>
                            <p className="text-sm text-gray-600">
                                <strong>Datum rođenja:</strong> {igrac.datum_rodjenja}
                            </p>
                            <p className="text-sm text-gray-600">
                                <strong>Mesto rođenja:</strong> {igrac.mesto_rodjenja}
                            </p>
                            <p className="text-sm text-gray-600">
                                <strong>Vrednost:</strong> {igrac.vrednost}
                            </p>
                        </div>
                    </div>
                    {/* Dugme za povratak */}
                    <div className="mt-6">
                        <button
                            onClick={() => navigate(-1)}
                            className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
                        >
                            Vrati se nazad
                        </button>
                    </div>
                </div>
            </div>
            <FooterWithLogo />
        </div>
    );
};

export default JedanIgrac;
