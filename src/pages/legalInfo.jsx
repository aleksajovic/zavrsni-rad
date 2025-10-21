import React from "react";
import { StickyNavbar } from "../components/navbar";
import { FooterWithLogo } from "../components/footer";

const LegalInfo = () => {
  return (
    <>
      <StickyNavbar />
      <div className="flex justify-center bg-gray-50 py-10 px-4">
        <div className="max-w-3xl bg-white p-8 rounded-2xl shadow-lg">
          <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
            Pravna obaveštenja i politika privatnosti
          </h1>

          <p className="mb-4 text-gray-700">
            Zvanična veb prezentacija fudbalskog kluba Real Madrid Beograd
            namenjena je informisanju članova, navijača i posetilaca o
            aktivnostima kluba.
          </p>

          <h2 className="text-lg font-semibold mt-6 mb-2 text-gray-800">Podaci o klubu</h2>
          <ul className="text-gray-700 list-disc list-inside mb-4">
            <li>Naziv: Fudblaski klub Real Madrid </li>
            <li>PIB: 109384756</li>
            <li>Matični broj: 28493012</li>
            <li>Adresa: Ulica Sportskih heroja 10, Beograd</li>
            <li>Email: kontakt@realmadrid-demo.rs</li>
          </ul>

          <h2 className="text-lg font-semibold mt-6 mb-2 text-gray-800">Politika privatnosti</h2>
          <p className="text-gray-700 mb-4">
            Ovaj sajt ne prikuplja, ne čuva niti deli lične podatke korisnika.
            Svi podaci uneti putem formulara koriste se isključivo u informativne svrhe.
          </p>

          <p className="text-gray-700">
            Korišćenjem ovog sajta prihvatate uslove korišćenja i politiku privatnosti
            navedenu na ovoj stranici.
          </p>
        </div>
      </div>
      <FooterWithLogo />
    </>
  );
};

export default LegalInfo;