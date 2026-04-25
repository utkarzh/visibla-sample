import BharathElectronics from "../../assets/brand-logos/bharath-electronics.svg";
import BMW from "../../assets/brand-logos/BMW.svg";
import FreezeBooking from "../../assets/brand-logos/freeze-booking.svg";
import Freightify from "../../assets/brand-logos/freightify.svg";
import Logissy from "../../assets/brand-logos/logissy.svg";
import Maersk from "../../assets/brand-logos/maersk.svg";
import Megafon from "../../assets/brand-logos/megafon.svg";
import Orbiting from "../../assets/brand-logos/orbiting.svg";

function Brands() {
  const BrandLogos = [
    Orbiting,
    BharathElectronics,
    BMW,
    FreezeBooking,
    Freightify,
    Logissy,
    Maersk,
    Megafon,
  ];

  // Duplicate the array to create a seamless infinite scroll
  const duplicatedBrandLogos = [...BrandLogos, ...BrandLogos];

  return (
    <div className="w-full h-auto flex items-center justify-center bg-black py-5">
      <div className="flex w-full overflow-hidden">
        <div className="flex items-center whitespace-nowrap animate-scrollX">
          {duplicatedBrandLogos.map((el, index) => (
            <div
              key={index}
              className="grid place-items-center w-[clamp(10rem,1rem+10vmin,20rem)] px-4 bg-brandBackground ml-2 mr-2 h-16 shadow-innerRight"
            >
              <img
                src={el}
                alt="Brand Logo"
                className="object-contain w-full h-full filter invert"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Brands;
