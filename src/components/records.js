import React from "react";
import Trofeji from "../slike/trofeji.png";
import TrofejiSlika from "../slike/trofejislika.svg"
import { Button } from "@material-tailwind/react";
import {MotionConfig, motion} from "framer-motion";

export function Record(){
    return(
     <>
     <h1 className=" p-12 font-sans text-center text-4xl md:text-5xl bg-gradient-to-r from-indigo-900 to-blue-200 bg-clip-text text-transparent font-semibold ">Rekordi kluba</h1>
     <div className=" flex flex-col md:flex-row items-center h-full w-full gap-4">
        <div className="w-full md:w-2/4 h-full ">
            <img src={Trofeji}
              alt="slika trofeji"
              className="w-full h-full object-cover rounded-xl"
            />

        </div>
        <div className="hidden md:block lg:block xl:block w-full md:w-2/4 h-full ">
            <p className="font-sans mb-2 text-gray-800 text-lg font-semibold">Evropski šampioni</p>
            <MotionConfig transition={{duration: 2}}>
            <motion.div     initial={{ width: 0 }}
                            whileInView={{ width: 280 }}
                 className=" pl-3 pr-5 pt-2 pb-2 rounded-r-3xl flex justify-between h-14 w-[28%] bg-gradient-to-r from-indigo-900 to-blue-200 mb-3">
                <img src={TrofejiSlika}
                alt="Slika trofeja2"
                />
                <p className="flex items-center font-sans text-3xl text-white">14</p>
            </motion.div>
            </MotionConfig>
            <p className="font-sans mb-2 text-gray-800 text-lg font-semibold">Nacionalne lige</p>
            <MotionConfig transition={{duration: 2}}>
            <motion.div 
             initial={{ width: 0 }}
             whileInView={{ width: 520 }}
             className=" pl-3 pr-5 pt-2 pb-2 rounded-r-3xl flex justify-between h-14 w-[70%] bg-gradient-to-r from-indigo-900 to-blue-200 mb-3">
                <img src={TrofejiSlika}
                alt="Slika trofeja2"
                />
                <p className="flex items-center font-sans text-3xl text-white">35</p>
            </motion.div>
            </MotionConfig>
            <p className="font-sans mb-2 text-gray-800 text-lg font-semibold">Kupovi</p>
            <MotionConfig transition={{duration: 2}}>
            <motion.div 
             initial={{ width: 0 }}
             whileInView={{ width: 400 }}
             className=" pl-3 pr-5 pt-2 pb-2 rounded-r-3xl flex justify-between h-14 w-[40%] bg-gradient-to-r from-indigo-900 to-blue-200 mb-3">
                <img src={TrofejiSlika}
                alt="Slika trofeja2"
                />
                <p className="flex items-center font-sans text-3xl text-white">20</p>
            </motion.div>
            </MotionConfig>
            <p className="font-sans mb-2 text-gray-800 text-lg font-semibold">FIFA klupska prvenstva</p>
            <MotionConfig transition={{duration: 2}}>
            <motion.div 
             initial={{ width: 0 }}
             whileInView={{ width: 160 }}
    
            className=" pl-3 pr-5 pt-2 pb-2 rounded-r-3xl flex justify-between h-14 w-[16%] bg-gradient-to-r from-indigo-900 to-blue-200 mb-3">
                <img src={TrofejiSlika}
                alt="Slika trofeja2"
                />
                <p className="flex items-center font-sans text-3xl text-white">8</p>
            </motion.div>
            </MotionConfig>
        </div>
     </div>
     <div className="h-full w-full flex justify-center md:pt-8">
     <Button variant="outlined" className="mt-4 px-7 py-[14px] text-[14px] rounded-lg">
        Pogledaj više
      </Button>
      </div>
     </>
    );

}