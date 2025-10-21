import { v4 as uuidv4 } from 'uuid';

const pozicije = [
    {
        id : uuidv4(),
        value: 'golman',
        label: "Golmani"
    },
    {
        id : uuidv4(),
        value: 'odbrana',
        label: "Odbrambeni"
    },
    {
        id : uuidv4(),
        value: 'vezni',
        label: "Vezni"
    },
    {
        id : uuidv4(),
        value: 'napadač',
        label: "Napadači"
    },

];

export default pozicije