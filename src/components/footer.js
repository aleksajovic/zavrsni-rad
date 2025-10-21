import { Typography } from "@material-tailwind/react";
import footerLogo from "../slike/bluelogo.svg";

export function FooterWithLogo() {
  return (
    <footer className="w-full bg-white p-8">
      <div className="flex flex-row flex-wrap items-center justify-center gap-y-6 gap-x-12 bg-white text-center md:justify-between">
        <img src={footerLogo} alt="logo-ct" className="w-10" />
        <ul className="flex flex-wrap items-center gap-y-2 gap-x-8">
          <li>
            <Typography
              as="a"
              href="https://www.facebook.com/RealMadrid/?locale=sr_RS"
              color="blue-gray"
              className="font-normal transition-colors hover:text-blue-500 focus:text-blue-500"
            >
              Facebook
            </Typography>
          </li>
          <li>
            <Typography
              as="a"
              href="https://www.instagram.com/realmadrid/"
              color="blue-gray"
              className="font-normal transition-colors hover:text-blue-500 focus:text-blue-500"
            >
              Instagram
            </Typography>
          </li>
          <li>
            <Typography
              as="a"
              href="https://x.com/realmadrid?&mx=2"
              color="blue-gray"
              className="font-normal transition-colors hover:text-blue-500 focus:text-blue-500"
            >
              Twitter
            </Typography>
          </li>
          <li>
            <Typography
              as="a"
              href="https://www.youtube.com/channel/UCWV3obpZVGgJ3j9FVhEjF2Q"
              color="blue-gray"
              className="font-normal transition-colors hover:text-blue-500 focus:text-blue-500"
            >
              YouTube
            </Typography>
          </li>
        </ul>
      </div>

      <hr className="my-8 border-blue-gray-50" />

      <div className="text-center">
        <Typography color="blue-gray" className="font-normal">
          Real Madrid CF &copy; 2025 Sva prava zadržava
        </Typography>

        <Typography
          as="a"
          href="/pravna-obavestenja"
          color="blue-gray"
          className="font-normal hover:text-blue-500 block mt-2"
        >
          Pravna obaveštenja i politika privatnosti
        </Typography>
      </div>
    </footer>
  );
}
