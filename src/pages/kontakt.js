import { NavbarDefault, StickyNavbar } from '../components/navbar';
import { FooterWithLogo, FooterWithSocialLinks } from '../components/footer';

const position = [51.505, -0.09];

const Kontakt = () => {
  return (
    <>
      <div className="overflow-x-scroll rounded-lg p-4 md:p-6 lg:overflow-visible bg-gray-100">
        <StickyNavbar />
        <div className="flex justify-center pt-4 md:p-8">
          <div className="flex flex-col justify-center h-full w-full lg:w-3/4">
            <div className="p-8 bg-white w-full flex items-center justify-center">
              <p className="text-5xl text-[#172554]">KONTAKT</p>
            </div>
            <div className="flex flex-col lg:flex-row items-center">
              {/* Mapa */}
              <div className="h-full w-full lg:w-1/2">
                <iframe
                  width="100%"
                  height="600"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight="0"
                  marginWidth="0"
                  src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Avenida.%20de%20Concha%20Espina,%201.%2028036.+(Santiago%20Bernabeu)&amp;t=&amp;z=12&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                >
                  <a href="https://www.maps.ie/population/">Population mapping</a>
                </iframe>
              </div>

              {/* Desna strana (Kontakt forma) */}
              <div className="h-full w-full lg:w-1/2 p-4 flex items-center justify-center ">
                <div className="space-y-8 w-full max-w-lg">
                  <div>
                    <p className="text-xl text-[#172554] font-semibold">Kontaktirajte nas:</p>
                    <form className="space-y-4 mt-4">
                      <input
                        type="text"
                        placeholder="Vaše ime"
                        className="w-full p-3 border rounded-md"
                      />
                      <input
                        type="email"
                        placeholder="Vaš email"
                        className="w-full p-3 border rounded-md"
                      />
                      <textarea
                        placeholder="Vaša poruka"
                        className="w-full p-3 border rounded-md"
                        rows="5"
                      />
                      <button
                        type="submit"
                        className="w-full bg-blue-600 text-white p-3 rounded-md"
                      >
                        Pošaljite poruku
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <FooterWithLogo />
    </>
  );
};

export default Kontakt;