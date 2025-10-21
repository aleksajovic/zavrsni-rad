import { useParams } from "react-router-dom";
import vestiBaza from "../data/vestiBaza";
import { StickyNavbar } from '../components/navbar';
import { FooterWithLogo } from '../components/footer';

const JednaVest = () => {
    const { id } = useParams(); 
    const vest = vestiBaza.find((v) => v.id === parseInt(id)); 

    if (!vest) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <p className="text-2xl text-gray-500">Vest nije pronađena.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-gray-100">

            <StickyNavbar />
            <div className="flex-grow flex justify-center pt-4 md:p-8">
                <div className="flex flex-col h-full w-full lg:w-3/4 bg-white rounded-lg p-6">

                    {vest.slika && (
                        <div className="mb-6">
                            <img
                                src={vest.slika}
                                alt={vest.naziv}
                                className="object-contain w-full max-h-96 rounded-md"
                            />
                        </div>
                    )}
   
                    <h1 className="text-3xl font-bold text-[#172554] mb-6">{vest.naziv}</h1>
                    

                    <p className="text-lg text-gray-700 mb-6">{vest.tekst}</p>


                    {vest.opsirno && (
                        <div className="text-lg text-gray-700 leading-relaxed">
                            {vest.opsirno}
                        </div>
                    )}
                </div>
            </div>

            <FooterWithLogo />
        </div>
    );
};

export default JednaVest;
