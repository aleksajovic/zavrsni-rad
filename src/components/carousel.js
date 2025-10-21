import { Carousel, Typography, Button } from "@material-tailwind/react";
import vestiBaza from "../data/vestiBaza";
import { useNavigate } from "react-router-dom";

export function CarouselWithContent() {
    const navigate = useNavigate();

    const handleReadMore = (id) => {
        navigate(`/jednavest/${id}`);
    };

    return (
        <Carousel className="rounded-xl">
            {vestiBaza.map(({ id, naziv, tekst, slika }) => (
                <div key={id} className="relative md:h-[80vh] h-[60vh]">
                    <img
                        src={slika}
                        alt={naziv}
                        className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 grid h-full w-full place-items-center items-end bg-gradient-to-t from-black/70 to-black/0">
                        <div className="w-3/4 md:pl-4 pb-16 md:pb-8 lg:pl-4 lg:pb-16">
                            <Typography
                                variant="h1"
                                color="white"
                                className="mb-4 md:mb-8 text-3xl md:text-4xl lg:text-5xl"
                            >
                                {naziv}
                            </Typography>
                            <Typography
                                variant="lead"
                                color="white"
                                className="hidden md:block mb-8 opacity-80"
                            >
                                {tekst.length > 150 ? `${tekst.substring(0, 150)}...` : tekst}
                            </Typography>
                            <div className="flex">
                                <Button
                                    size="lg"
                                    color="white"
                                    onClick={() => handleReadMore(id)}
                                >
                                    Pročitaj više
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </Carousel>
    );
}
