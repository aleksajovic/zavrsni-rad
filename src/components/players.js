import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
} from "@material-tailwind/react";

import igraci from "../data/igraci.js";
import pozicije from "../data/pozicije.js";
import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { useNavigate } from "react-router-dom"; 

export function Players() {
  const [izabranaPozicija, setIzabranaPozicija] = useState("golman");
  const navigate = useNavigate(); 

  const handleReadMore = (id) => {
    navigate(`/igrac/${id}`); 
  };

  return (
    <div className="p-6 bg-gray-100">
      <Tabs value={izabranaPozicija}>

        <TabsHeader className="bg-white shadow-lg rounded-lg">
          {pozicije.map(({ value, label, id }) => (
            <Tab
              onClick={() => setIzabranaPozicija(value)}
              key={id}
              value={value}
              className="lg:text-lg font-semibold sm:text-sm "
            >
              {label}
            </Tab>
          ))}
        </TabsHeader>

        <TabsBody className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
          {igraci.map(
            ({
              id,
              ime,
              mesto_rodjenja,
              datum_rodjenja,
              visina,
              vrednost,
              slika,
              pozicija,
            }) =>
              pozicija === izabranaPozicija && (
                <MotionConfig key={id} transition={{ duration: 0.8 }}>
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <div className="shadow-md hover:shadow-lg transition-shadow rounded-xl bg-white overflow-hidden">
                      <div className="h-48 flex justify-center items-center bg-blue-gray-400">
                        <img
                          className="max-h-full max-w-full object-contain"
                          src={require(`../slike/${slika}`)}
                          alt={ime}
                        />
                      </div>
                      <div className="p-4">
                        <h5 className="text-lg font-bold text-blue-gray-800 mb-2">
                          {ime}
                        </h5>
                        <p className="text-sm text-gray-600">
                          Visina: {visina}
                        </p>
                        <p className="text-sm text-gray-600">
                          Datum rođenja: {datum_rodjenja}
                        </p>
                        <p className="text-sm text-gray-600">
                          Mesto rođenja: {mesto_rodjenja}
                        </p>
                        <p className="text-sm text-gray-600">
                          Vrednost: {vrednost}
                        </p>
                      </div>
                      {/* Footer */}
                      <div className="p-4 pt-0">
                        <button
                          onClick={() => handleReadMore(id)} // Dodano
                          className="bg-blue-600 text-white text-sm py-2 px-4 rounded w-full hover:bg-blue-700"
                        >
                          Pročitaj više
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </MotionConfig>
              )
          )}
        </TabsBody>
      </Tabs>
    </div>
  );
}
