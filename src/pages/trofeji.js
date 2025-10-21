import trofejiData from "../data/trofeji-baza";
import { StickyNavbar } from "../components/navbar";
import { FooterWithLogo } from "../components/footer";
import trofejiBaner from "../slike/trofejiBaner.png";

const Trofeji = () => {
    return (
        <>
            <div className="overflow-x-scroll rounded-lg p-4 md:p-6 lg:overflow-visible bg-gray-100">
                <StickyNavbar />
                <div className="flex justify-center pt-4 md:p-8">
                    <div className="flex flex-col justify-center h-full w-full lg:w-3/4">
                        <div className="p-8 bg-white w-full flex items-center justify-center">
                            <p className="text-5xl text-[#172554]">Trofeji kluba</p>
                        </div>
                        <img className="" src={trofejiBaner} alt="baner" />
                        <div className="bg-gray-200 p-4">
                            {trofejiData.map(({ id, naslov, opis, slika }) => (
                                <div
                                    key={id}
                                    className="flex flex-row items-center justify-between gap-6 bg-white p-4 rounded-lg shadow-md mb-4"
                                >
                                    <div className="flex justify-center items-center w-1/3">
                                        <img
                                            src={slika}
                                            alt={naslov}
                                            className="rounded-md w-full max-h-48 object-contain"
                                        />
                                    </div>
                                    <div className="flex flex-col justify-center w-2/3">
                                        <p className="text-xl font-bold text-gray-800">{naslov}</p>
                                        <p className="text-l text-gray-600">{opis}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <FooterWithLogo />
        </>
    );
};

export default Trofeji;
