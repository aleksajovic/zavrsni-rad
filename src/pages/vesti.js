import vestiBaza from "../data/vestiBaza";
import { StickyNavbar } from '../components/navbar';
import { FooterWithLogo } from '../components/footer';
import { useNavigate } from "react-router-dom";

const Vesti = () => {
    const navigate = useNavigate();

    const handleReadMore = (id) => {
        navigate(`/jednavest/${id}`);
    };

    return (
        <div className="overflow-x-scroll rounded-lg p-4 md:p-6 lg:overflow-visible bg-gray-100">
            <div className="bg-[#f7f7f7] min-h-screen">
                <StickyNavbar />
                <div className="flex justify-center pt-4 md:p-8">
                    <div className="flex flex-col justify-center h-full w-full lg:w-3/4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {vestiBaza.map(({ id, naziv, tekst, slika }) => (
                                <div key={id} className="flex flex-col bg-[#f2f2f2] rounded-2xl p-4">
                                    <div className=" flex flex-row mb-4 items-center justify-center uppercase text-lg font-bold">
                                        {naziv}
                                    </div>
                                    {slika && (
                                        <div className=" flex items-center justify-center mb-4">
                                            <img
                                                src={slika}
                                                alt={naziv}
                                                className="object-top rounded-md w-full max-h-64 object-cover"
                                            />
                                        </div>
                                    )}
                                    <div className="mb-4">{tekst}</div>
                                    <button
                                        className="bg-blue-gray-600 text-white p-2 rounded mt-auto"
                                        onClick={() => handleReadMore(id)}
                                    >
                                        PROČITAJ VISE
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <FooterWithLogo />
        </div>
    );
};

export default Vesti;
