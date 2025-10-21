import { v4 as uuidv4 } from 'uuid';

const proizvodiBaza = [
    {
        id : uuidv4(),
        naziv: 'Domaći dres',
        velicine:[ {velicina:'s',
                    kolicina:5
                    },
                    {velicina:'m',
                    kolicina:4
                    },
                    {velicina:'l',
                    kolicina:7,
                    },
                    {velicina:'xl',
                    kolicina:5,
                    }],
        cena: '7000',
        slika: 'beliDres.png',
    },
    {
        id : uuidv4(),
        naziv: 'Gostujući dres',
        velicine:[ {velicina:'s',
                    kolicina:5
                    },
                    {velicina:'m',
                    kolicina:4
                    },
                    {velicina:'l',
                    kolicina:7,
                    },
                    {velicina:'xl',
                    kolicina:5,
                    }],
       cena: '7000',
      slika: 'plaviDres.png',
    },
    {
        id : uuidv4(),
        naziv: 'Dres golmana',
        velicine:[ {velicina:'s',
                    kolicina:5
                    },
                    {velicina:'m',
                    kolicina:4
                    },
                    {velicina:'l',
                    kolicina:7,
                    },
                    {velicina:'xl',
                    kolicina:5,
                    }],
      cena: '7000',
      slika: 'zeleniDres.png',
    },
    {
        id : uuidv4(),
        naziv: 'Majica',
        velicine:[ {velicina:'s',
                    kolicina:5
                    },
                    {velicina:'m',
                    kolicina:4
                    },
                    {velicina:'l',
                    kolicina:7,
                    },
                    {velicina:'xl',
                    kolicina:5,
                    }],
    cena: '4000',
    slika: 'majica.png',
    },
    {
        id : uuidv4(),
        naziv: 'Muška trenerka',
        velicine:[ {velicina:'s',
                    kolicina:5
                    },
                    {velicina:'m',
                    kolicina:4
                    },
                    {velicina:'l',
                    kolicina:7,
                    },
                    {velicina:'xl',
                    kolicina:5,
        }],
        cena: '12000',
        slika: 'trenerka.png',
    },
    {
        id : uuidv4(),
        naziv: 'Jakna',
        velicine:[ {velicina:'s',
                    kolicina:5
                    },
                    {velicina:'m',
                    kolicina:4
                    },
                    {velicina:'l',
                    kolicina:7,
                    },
                    {velicina:'xl',
                    kolicina:5,
                    }],
    cena: '20000',
    slika: 'jakna.png',
    },
    {
        id : uuidv4(),
        naziv: 'Torba',
        cena: '6000',
        slika: 'torba.png',
        kolicina: 5
    },
    {
        id : uuidv4(),
        naziv: 'Kačket',
        cena: '2000',
        slika: 'kacket.png',
        kolicina: 2
    }
]

export default proizvodiBaza;