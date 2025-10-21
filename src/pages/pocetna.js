
import { CarouselWithContent } from '../components/carousel';
import { FooterWithLogo, FooterWithSocialLinks } from '../components/footer';
import { NavbarDefault, StickyNavbar } from '../components/navbar';
import { Record } from '../components/records';
import { Sponsors } from '../components/sponsors';
import { Players } from '../components/players';




const PocetnaStrana = () => {
    return (
        <>
        <div className="overflow-x-scroll rounded-lg p-4 md:p-6 lg:overflow-visible bg-gray-50">
              <StickyNavbar/>
              <div className="flex justify-center pt-4 md:p-8">
                <div className="  h-full w-full lg:w-3/4 ">
                  <CarouselWithContent/>
                  <Record />
                  <Players />
                  <Sponsors/>
                </div>
             
              </div>
           
        </div>
    
        <FooterWithLogo/>
        </>
      );
};


export default PocetnaStrana;