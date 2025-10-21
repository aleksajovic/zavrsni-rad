import React, { useState } from "react";
import { StickyNavbar } from "../components/navbar";
import { FooterWithLogo } from "../components/footer";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
  Select,
  Option,
} from "@material-tailwind/react";
import proizvodiBaza from "../data/proizvodi-baza";
import { useCart } from "../components/cartContext";
import baner from "../slike/shop-baner.png";

const Proizvodi = () => {
  const { addItemToCart } = useCart();
  const [selectedSizes, setSelectedSizes] = useState({});
  const [quantities, setQuantities] = useState({});

  const handleSizeChange = (productId, size) => {
    setSelectedSizes((prevState) => ({
      ...prevState,
      [productId]: size,
    }));
  };

  const handleQuantityChange = (productId, quantity) => {
    setQuantities((prevState) => ({
      ...prevState,
      [productId]: quantity,
    }));
  };

  const handleAddToCart = (product) => {
    const selectedSize = selectedSizes[product.id];
    if (!selectedSize) {
      alert("Molimo odaberite veličinu.");
      return;
    }
    const quantity = quantities[product.id] || 1;
    const item = { ...product, size: selectedSize, quantity };
    addItemToCart(item, quantity);
  };

  return (
    <>
      <div className="bg-gray-50 min-h-screen">
        <StickyNavbar />
        {/* Baner */}
        <div className="relative h-64 w-full">
          <img
            className="w-full h-full object-cover"
            src={baner}
            alt="Proizvodi Baner"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <Typography
              variant="h1"
              className="text-4xl font-bold text-white uppercase"
            >
              Proizvodi
            </Typography>
          </div>
        </div>

        {/* Proizvodi */}
        <div className="container mx-auto py-12 px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {proizvodiBaza.length > 0 ? (
              proizvodiBaza.map(
                ({ id, naziv, cena, slika, velicine = [], kolicina }) => (
                  <Card
                    key={id}
                    className="shadow-lg rounded-lg hover:shadow-xl transition-shadow"
                  >
                    <CardHeader
                      shadow={false}
                      floated={false}
                      className="h-56 overflow-hidden"
                    >
                      <img
                        src={require(`../slike/${slika}`)}
                        alt={naziv}
                        className="h-full w-full object-cover rounded-t-lg"
                      />
                    </CardHeader>
                    <CardBody className="p-4">
                      <Typography
                        color="blue-gray"
                        className="font-semibold text-lg mb-2"
                      >
                        {naziv}
                      </Typography>
                      <Typography
                        color="blue-gray"
                        className="text-md font-bold mb-4"
                      >
                        {cena} RSD
                      </Typography>
                      {velicine.length > 0 && (
                        <Select
                          label="Izaberite veličinu"
                          value={selectedSizes[id] || ""}
                          onChange={(size) => handleSizeChange(id, size)}
                          className="my-2"
                        >
                          {velicine.map(({ velicina }) => (
                            <Option key={velicina} value={velicina}>
                              {velicina}
                            </Option>
                          ))}
                        </Select>
                      )}
                      <input
                        type="number"
                        min="1"
                        value={quantities[id] || 1}
                        onChange={(e) =>
                          handleQuantityChange(id, parseInt(e.target.value))
                        }
                        className="w-full p-2 border border-gray-300 rounded my-2"
                        placeholder="Količina"
                      />
                    </CardBody>
                    <CardFooter className="p-4 pt-0">
                      <Button
                        ripple={false}
                        fullWidth={true}
                        className="bg-blue-600 text-white hover:bg-blue-700 transition-all"
                        onClick={() =>
                          handleAddToCart({ id, naziv, cena, slika, velicine })
                        }
                      >
                        Dodaj u korpu
                      </Button>
                    </CardFooter>
                  </Card>
                )
              )
            ) : (
              <Typography
                color="gray"
                className="text-center col-span-full text-lg"
              >
                Trenutno nema dostupnih proizvoda.
              </Typography>
            )}
          </div>
        </div>
      </div>
      <FooterWithLogo />
    </>
  );
};

export default Proizvodi;
