import sponzor1 from "../slike/abbott_gray.svg"
import sponzor2 from "../slike/adidas_gray.svg"
import sponzor3 from "../slike/adobe_gray.svg"
import sponzor4 from "../slike/bmw_gray.svg"
import sponzor5 from "../slike/cantabria-labs_gray.svg"
import sponzor6 from "../slike/cisco_gray.svg"
import sponzor7 from "../slike/daktronics_gray.svg"
import sponzor8 from "../slike/dubai_gray.svg"
import sponzor9 from "../slike/ea-sports_gray.svg"
import sponzor10 from "../slike/easymarkets_gray.svg"
import sponzor11 from "../slike/emirates_gray.svg"
import sponzor12 from "../slike/mahou_gray.svg"
import sponzor13 from "../slike/nivea_gray.svg"
import sponzor14 from "../slike/palladium_gray.svg"
import sponzor15 from "../slike/softtek_gray.svg"


export function Sponsors(){
    return (
    <>
    <div class="grid divide-gray-700 divide-y">
        <div className="h-12 w-full"> </div>
        <div className="h-8 w-full"> </div>
    </div>
    <div className="flex flex-row justify-center gap-12">
    <img className=" transform transition duration-700 hover:scale-150 hover:opacity-100 opacity-70" src={sponzor11} alt="sponzor"/>
        <img className=" transform transition duration-700 hover:scale-150 hover:opacity-100 opacity-70" src={sponzor2} alt="sponzor"/>
    </div>
    <div className="hidden lg:flex flex-row justify-center gap-12 ">
        <img className=" transform transition duration-700 hover:scale-150 hover:opacity-100 opacity-70" src={sponzor1} alt="sponzor"/>
        <img className=" transform transition duration-700 hover:scale-150 hover:opacity-100 opacity-70" src={sponzor12} alt="sponzor"/>
        <img className=" transform transition duration-700 hover:scale-150 hover:opacity-100 opacity-70" src={sponzor3} alt="sponzor"/>
        <img className=" transform transition duration-700 hover:scale-150 hover:opacity-100 opacity-70" src={sponzor4} alt="sponzor"/>
        <img className=" transform transition duration-700 hover:scale-150 hover:opacity-100 opacity-70" src={sponzor5} alt="sponzor"/>
    </div>
    <div className="hidden lg:flex flex-row justify-center gap-12">
        <img className=" transform transition duration-700 hover:scale-150 hover:opacity-100 opacity-70" src={sponzor6} alt="sponzor"/>
        <img className=" transform transition duration-700 hover:scale-150 hover:opacity-100 opacity-70" src={sponzor7} alt="sponzor"/>
        <img className=" transform transition duration-700 hover:scale-150 hover:opacity-100 opacity-70" src={sponzor8} alt="sponzor"/>
        <img className=" transform transition duration-700 hover:scale-150 hover:opacity-100 opacity-70" src={sponzor9} alt="sponzor"/>
        <img className=" transform transition duration-700 hover:scale-150 hover:opacity-100 opacity-70" src={sponzor10} alt="sponzor"/>
    </div>
    </>
    );
}