import igraci from "../data/igraci"; // Podaci o igračima
import { StickyNavbar } from "../components/navbar";
import { FooterWithLogo } from "../components/footer";
import { useNavigate } from "react-router-dom";

const Igraci = () => {
    const navigate = useNavigate();

    const handleReadMore = (id) => {
        navigate(`/igrac/${id}`); // Ruta za detalje igrača
    };

    return (
        <div className="overflow-x-scroll rounded-lg p-4 md:p-6 lg:overflow-visible bg-gray-100">
            <div className="bg-[#f7f7f7] min-h-screen">
                <StickyNavbar />
                <div className="flex justify-center pt-4 md:p-8">
                    <div className="flex flex-col justify-center h-full w-full lg:w-3/4">
                        {igraci && igraci.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {igraci.map(
                                    ({
                                        id,
                                        ime,
                                        pozicija,
                                        slika,
                                        visina,
                                        datum_rodjenja,
                                        mesto_rodjenja,
                                        vrednost,
                                    }) => (
                                        <div
                                            key={id}
                                            className="flex flex-col bg-white rounded-2xl p-4 shadow-lg"
                                        >
                                            {/* Slika igrača */}
                                            <div className="flex items-center justify-center mb-4">
                                                <img
                                                    src={require(`../slike/${slika}`)}
                                                    alt={`Slika igrača ${ime}`}
                                                    loading="lazy"
                                                    className="rounded-md w-full h-48 object-contain bg-gray-100"
                                                />
                                            </div>
                                            {/* Podaci o igraču */}
                                            <div className="text-center text-lg font-bold uppercase text-blue-gray-800 mb-2">
                                                {ime}
                                            </div>
                                            <div className="text-sm text-gray-600 mb-2">
                                                Pozicija: {pozicija}
                                            </div>
                                            <div className="text-sm text-gray-600 mb-2">
                                                Visina: {visina}
                                            </div>
                                            <div className="text-sm text-gray-600 mb-2">
                                                Datum rođenja: {datum_rodjenja}
                                            </div>
                                            <div className="text-sm text-gray-600 mb-2">
                                                Mesto rođenja: {mesto_rodjenja}
                                            </div>
                                            <div className="text-sm text-gray-600 mb-4">
                                                Vrednost: {vrednost}
                                            </div>
                                            {/* Dugme za više informacija */}
                                            <button
                                                className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
                                                onClick={() => navigate(`/igrac/${id}`)}
                                            >
                                                PROČITAJ VIŠE
                                            </button>
                                        </div>
                                    )
                                )}
                            </div>
                        ) : (
                            <div className="text-center py-20">
                                <h2 className="text-xl font-bold text-gray-700">
                                    Trenutno nema dostupnih igrača.
                                </h2>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <FooterWithLogo />
        </div>
    );
};

export default Igraci;
