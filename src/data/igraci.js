import { v4 as uuidv4 } from 'uuid';



  /*`Thibaut Courtois je belgijski fudbaler i prvi golman Real Madrida. 
  Rođen je 1992. godine u Belgiji, a profesionalnu karijeru započeo je u Genku, 
  da bi kasnije branio za Chelsea i Atletico Madrid. Sa Real Madridom je osvojio 
  više puta Ligu šampiona, La Ligu i brojne druge trofeje. Poznat je po 
  neverovatnim refleksima, odličnoj igri na liniji i sigurnosti na visini.` */

const igraci = [
  {
    id: 1,
    ime: 'Thibaut Courtois',
    pozicija: 'golman',
    datum_rodjenja: '11.05.1992.',
    mesto_rodjenja: 'Bree (Belgija)',
    visina: '2.0',
    vrednost: '50m',
    slika: 'COURTOIS_carita_380x501.png',
    biografija: "Thibaut Courtois je belgijski fudbaler i prvi golman Real Madrida. Rođen je 1992. godine u Belgiji, a profesionalnu karijeru započeo je u Genku, da bi kasnije branio za Chelsea i Atletico Madrid. Sa Real Madridom je osvojio više puta Ligu šampiona, La Ligu i brojne druge trofeje. Poznat je po neverovatnim refleksima, odličnoj igri na liniji i sigurnosti na visini.",
    klubovi: [
      { ime: "Genk", od: "2009", do: "2011" },
      { ime: "Chelsea", od: "2011", do: "2018" },
      { ime: "Real Madrid", od: "2018", do: "danas" }
    ],
    statistika: { utakmice: 200, odbrane: 520, cleanSheets: 80 },
    trofeji: ["La Liga 2019/20", "Liga šampiona 2021/22", "Španski superkup 2019"]
  },
  {
    id: 2,
    ime: 'Andriy Lunin',
    pozicija: 'golman',
    datum_rodjenja: '11.02.1999.',
    mesto_rodjenja: 'Krasnograd (Ukrajina)',
    visina: '1.91',
    vrednost: '8m',
    slika: 'LUNIN_carita_380x501.png',
    biografija: 'Andriy Lunin je mladi ukrajinski golman Real Madrida. Rođen 1999. godine,svoju profesionalnu karijeru započeo je u Dinamu Kijev. Poznat je po odličnim refleksima, smirenosti pod pritiskom i sposobnosti da brani teške šuteve. Real Madrid mu je omogućio da se razvija na evropskoj sceni i da stiče iskustvo kroz pozajmice u španskim klubovima.',
    klubovi: [
      { ime: "Zorya Luhansk", od: "2016", do: "2017" },
      { ime: "Real Madrid", od: "2018", do: "danas" },
      { ime: "Real Valladolid (pozajmica)", od: "2019", do: "2020" }
    ],
    statistika: { utakmice: 40, odbrane: 90, cleanSheets: 15 },
    trofeji: ["La Liga 2019/20", "Liga šampiona 2021/22"]
  },
  {
    id: 3,
    ime: 'Kepa Arrizabalaga',
    pozicija: 'golman',
    datum_rodjenja: '10.03.1994.',
    mesto_rodjenja: 'Ondarroa (Španija)',
    visina: '1.88',
    vrednost: '20m',
    slika: 'KEPA_380x501.png',
    biografija: `Kepa Arrizabalaga je španski golman poznat po refleksima i odličnoj tehnici. 
      Rođen u Ondarroi 1994. godine, profesionalnu karijeru započeo je u Athletic Bilbau, 
      da bi potom branio u Chelseaju. Njegova sposobnost da čita igru i reaguje na neočekivane situacije 
      ga čini pouzdanim čuvarom mreže.`,
    klubovi: [
      { ime: "Athletic Bilbao", od: "2013", do: "2018" },
      { ime: "Chelsea", od: "2018", do: "danas" }
    ],
    statistika: { utakmice: 120, odbrane: 300, cleanSheets: 40 },
    trofeji: ["Liga šampiona 2020/21", "Premijer liga 2020/21"]
  },
  {
    id: 4,
    ime: 'Daniel Carvajal Ramos',
    pozicija: 'odbrana',
    datum_rodjenja: '11.01.1992.',
    mesto_rodjenja: 'Leganés (Španija)',
    visina: '1.73',
    vrednost: '12m',
    slika: 'CARVAJAL_carita_380x501.png',
    biografija: `Daniel Carvajal Ramos je španski desni bek Real Madrida, poznat po brzini, 
      upornosti i preciznom centaršutu. Rođen je 1992. godine u Leganésu, a karijeru je započeo 
      u Real Madrid B timu, a zatim nastupao u Bayer Leverkusenu pre povratka u prvi tim Reala. 
      Sa klubom je osvojio višestruke titule i Ligu šampiona.`,
    klubovi: [
      { ime: "Real Madrid B", od: "2009", do: "2012" },
      { ime: "Bayer Leverkusen", od: "2012", do: "2013" },
      { ime: "Real Madrid", od: "2013", do: "danas" }
    ],
    statistika: { utakmice: 250, golovi: 10, asistencije: 45 },
    trofeji: ["La Liga 2016/17", "Liga šampiona 2016/17, 2017/18, 2021/22"]
  },
  {
    id: 5,
    ime: 'Éder Gabriel Militão',
    pozicija: 'odbrana',
    datum_rodjenja: '18.01.1998.',
    mesto_rodjenja: 'Sertãozinho (Brazil)',
    visina: '1.86',
    vrednost: '70m',
    slika: 'MILITAO_carita_380x501.png',
    biografija: `Éder Gabriel Militão je brazilski defanzivac poznat po snazi, visini i sposobnosti 
      da se prilagodi različitim odbrambenim ulogama. Rođen je 1998. godine u Brazilu, a karijeru 
      je započeo u São Paulu, pre nego što je potpisao za Real Madrid. Poznat je po izuzetnoj 
      čitanju igre i sposobnosti da neutralizuje napadače.`,
    klubovi: [
      { ime: "São Paulo", od: "2016", do: "2018" },
      { ime: "Porto", od: "2018", do: "2019" },
      { ime: "Real Madrid", od: "2019", do: "danas" }
    ],
    statistika: { utakmice: 90, golovi: 5, asistencije: 2 },
    trofeji: ["La Liga 2019/20", "Liga šampiona 2021/22"]
  },
  {
    id: 6,
    ime: 'David Alaba',
    pozicija: 'odbrana',
    datum_rodjenja: '24.06.1992.',
    mesto_rodjenja: 'Viena (Austria)',
    visina: '1.80',
    vrednost: '30m',
    slika: 'ALABA_carita_380x501.png',
    biografija: `David Alaba je austrijski fudbaler sa bogatim iskustvom, sposoban da igra na više 
      pozicija u odbrani i veznom redu. Rođen u Beču 1992. godine, svoju karijeru gradio je 
      u Bayern Minhenu, pre dolaska u Real Madrid. Alaba je poznat po tehnici, preciznim pasovima 
      i vođstvu na terenu.`,

    klubovi: [
      { ime: "Austria Wien", od: "2008", do: "2010" },
      { ime: "Bayern München", od: "2010", do: "2021" },
      { ime: "Real Madrid", od: "2021", do: "danas" }
    ],
    statistika: { utakmice: 100, golovi: 5, asistencije: 12 },
    trofeji: ["La Liga 2021/22", "Liga šampiona 2021/22", "Bundesliga 2010-2021"]
  },
  {
    id: 7,
    ime: 'José I. Fernández Iglesias',
    pozicija: 'odbrana',
    datum_rodjenja: '18.01.1990.',
    mesto_rodjenja: 'Madrid (Španija)',
    visina: '1.80',
    vrednost: '5m',
    slika: 'NACHO_carita_380x501.png',
    biografija: `José I. Fernández Iglesias, poznat kao Nacho, je španski defanzivac Real Madrida. 
      Rođen 1990. godine u Madridu, poznat je po svestranosti, pouzdanosti i profesionalizmu. 
      Nacho može igrati na više pozicija u odbrani i često je ključan u teškim utakmicama.`,
    klubovi: [
      { ime: "Real Madrid B", od: "2008", do: "2010" },
      { ime: "Real Madrid", od: "2010", do: "danas" }
    ],
    statistika: { utakmice: 200, golovi: 5, asistencije: 7 },
    trofeji: ["La Liga 2011/12", "Liga šampiona 2013/14, 2015/16, 2016/17, 2017/18, 2021/22"]
  },
  {
    id: 8,
    ime: 'Lucas Vázquez Iglesias',
    pozicija: 'odbrana',
    datum_rodjenja: '01.07.1991.',
    mesto_rodjenja: 'Curtis (Španija)',
    visina: '1.73',
    vrednost: '5m',
    slika: 'LUCAS_carita_380x501.png',
    biografija: `Lucas Vázquez Iglesias je španski bek/krilo Real Madrida, poznat po brzini, 
      driblingu i energiji na terenu. Rođen 1991. godine, svoju karijeru gradio je u Real Madrid 
      B timu i Levanteu pre povratka u prvi tim Reala. Njegova upornost i precizni centaršutevi 
      doprinose ofanzivnoj snazi tima.`,
    klubovi: [
      { ime: "Real Madrid B", od: "2010", do: "2015" },
      { ime: "Espanyol (pozajmica)", od: "2014", do: "2015" },
      { ime: "Real Madrid", od: "2015", do: "danas" }
    ],
    statistika: { utakmice: 180, golovi: 15, asistencije: 25 },
    trofeji: ["La Liga 2016/17", "Liga šampiona 2016/17, 2017/18, 2021/22"]
  },
  {
    id: 9,
    ime: 'Francisco José García Torres',
    pozicija: 'odbrana',
    datum_rodjenja: '14.08.1999.',
    mesto_rodjenja: 'Ciudad Real (Španija)',
    visina: '1.69',
    vrednost: '15m',
    slika: 'FRAN_GARCIA_carita_380x501.png',
    biografija: `Francisco José García Torres, poznat kao Fran García, je španski levi bek. 
      Rođen 1999. godine u Ciudad Realu, Fran je poznat po brzini, sposobnosti da stvara prilike 
      i sigurnoj igri u odbrani. Igrao je za mlađe španske timove pre nego što se pridružio Real Madridu.`,
    klubovi: [
      { ime: "Getafe", od: "2017", do: "2020" },
      { ime: "Real Madrid", od: "2020", do: "danas" }
    ],
    statistika: { utakmice: 50, golovi: 2, asistencije: 10 },
    trofeji: ["La Liga 2021/22"]
  },
  {
    id: 10,
    ime: 'Antonio Rüdiger',
    pozicija: 'odbrana',
    datum_rodjenja: '03.03.1993.',
    mesto_rodjenja: 'Berlin (Nemačka)',
    visina: '1.90',
    vrednost: '25m',
    slika: 'RUDIGER_carita_380x501.png',
    biografija: `Antonio Rüdiger je nemački defanzivac, poznat po fizičkoj snazi i sposobnosti 
       da neutralizuje napadače. Rođen 1993. godine u Berlinu, karijeru je započeo u Stuttgartu, 
       a nastavio u Romi i Chelseaju pre dolaska u Real Madrid. Rüdiger se ističe u duelima i vođstvu odbrane.`,
    klubovi: [
      { ime: "VfB Stuttgart", od: "2009", do: "2015" },
      { ime: "Roma", od: "2015", do: "2017" },
      { ime: "Chelsea", od: "2017", do: "2022" },
      { ime: "Real Madrid", od: "2022", do: "danas" }
    ],
    statistika: { utakmice: 120, golovi: 6, asistencije: 5 },
    trofeji: ["La Liga 2022/23", "Liga šampiona 2021/22, 2022/23"]
  },
  {
    id: 11,
    ime: 'Ferland Mendy',
    pozicija: 'odbrana',
    datum_rodjenja: '08.06.1995.',
    mesto_rodjenja: 'Meulan-en-Yvelines (Francuska)',
    visina: '1.80',
    vrednost: '20m',
    slika: 'MENDY_carita_380x501.png',
    biografija: `Ferland Mendy je francuski levi bek Real Madrida, poznat po brzini, snazi i preciznim centrima. 
       Rođen 1995. godine, profesionalnu karijeru gradio je u Le Havreu i Lyonu pre dolaska u Real. 
       Mendy je ključan u odbrani i napadu sa leve strane terena.`,
    klubovi: [
      { ime: "Le Havre", od: "2013", do: "2017" },
      { ime: "Lyon", od: "2017", do: "2020" },
      { ime: "Real Madrid", od: "2020", do: "danas" }
    ],
    statistika: { utakmice: 90, golovi: 3, asistencije: 8 },
    trofeji: ["La Liga 2021/22", "Liga šampiona 2021/22"]
  },
  {
    id: 12,
    ime: 'Luka Modric',
    pozicija: 'vezni',
    datum_rodjenja: '09.09.1985.',
    mesto_rodjenja: 'Zadar (Hrvatska)',
    visina: '1.72',
    vrednost: '10m',
    slika: 'MODRIC_carita_380x501.png',
    biografija: `Luka Modric je hrvatski vezista, jedan od najboljih u svojoj generaciji. Rođen 1985. godine u Zadru, 
       profesionalnu karijeru započeo je u Dinamu, a zatim nastupao za Tottenham i Real Madrid. 
       Modric je poznat po viziji, preciznim pasovima i sposobnosti da kontroliše tempo igre.`,
    klubovi: [
      { ime: "Dinamo Zagreb", od: "2003", do: "2008" },
      { ime: "Tottenham", od: "2008", do: "2012" },
      { ime: "Real Madrid", od: "2012", do: "danas" }
    ],
    statistika: { utakmice: 400, golovi: 40, asistencije: 80 },
    trofeji: ["La Liga 2016/17, 2019/20", "Liga šampiona 2013/14, 2015/16, 2016/17, 2017/18, 2019/20, 2021/22"]
  },
  {
    id: 13,
    ime: 'Eduardo Camavinga',
    pozicija: 'vezni',
    datum_rodjenja: '10.11.2002.',
    mesto_rodjenja: 'Cabinda (Angola)',
    visina: '1.82',
    vrednost: '90m',
    slika: 'CAMAVINGA_carita_380x501.png',
    biografija: `Eduardo Camavinga je mlad i talentovan francuski vezista. Rođen 2002. godine u Angoli, 
       svoju karijeru započeo je u Rennesu pre dolaska u Real Madrid. Poznat je po kreativnosti, driblingu 
       i sposobnosti da se uklopi u sredinu terena i odbrambene zadatke.`,
    klubovi: [
      { ime: "Rennes", od: "2019", do: "2021" },
      { ime: "Real Madrid", od: "2021", do: "danas" }
    ],
    statistika: { utakmice: 60, golovi: 2, asistencije: 5 },
    trofeji: ["La Liga 2021/22", "Liga šampiona 2021/22"]
  },
  {
    id: 14,
    ime: 'Federico Santiago Valverde Dipetta',
    pozicija: 'vezni',
    datum_rodjenja: '22.07.1998.',
    mesto_rodjenja: 'Montevideo (Urugvaj)',
    visina: '1.82',
    vrednost: '100m',
    slika: 'VALVERDE_carita_380x501.png',
    biografija: `Federico Santiago Valverde Dipetta je urugvajski vezista poznat po energiji, 
       preciznim pasovima i snažnom šutu sa distance. Rođen 1998. godine u Montevideu, 
       karijeru je razvio u Penarolu i Real Madridu. Valverde je ključan u ofanzivnim i defanzivnim fazama igre.`,
    klubovi: [
      { ime: "Peñarol", od: "2015", do: "2016" },
      { ime: "Deportivo La Coruña (pozajmica)", od: "2017", do: "2018" },
      { ime: "Real Madrid", od: "2018", do: "danas" }
    ],
    statistika: { utakmice: 110, golovi: 10, asistencije: 15 },
    trofeji: ["La Liga 2019/20, 2021/22", "Liga šampiona 2021/22"]
  },
  {
    id: 15,
    ime: 'Aurélien Tchouaméni',
    pozicija: 'vezni',
    datum_rodjenja: '27.01.2000.',
    mesto_rodjenja: 'Rouen (Francuska)',
    visina: '1.82',
    vrednost: '90m',
    slika: 'TCHOUAMENI_carita380x501.png',
    biografija: `Aurélien Tchouaméni je francuski vezni igrač poznat po fizičkoj snazi i sposobnosti 
       da pokrije sredinu terena. Rođen 2000. godine u Rouenu, prethodno je nastupao za Monaco. 
       Tchouaméni je pouzdan u defanzivnim zadacima i često inicira ofanzivne akcije.`,
    klubovi: [
      { ime: "Monaco", od: "2018", do: "2022" },
      { ime: "Real Madrid", od: "2022", do: "danas" }
    ],
    statistika: { utakmice: 40, golovi: 2, asistencije: 3 },
    trofeji: ["La Liga 2022/23"]
  },
  {
    id: 16,
    ime: 'Daniel Ceballos Fernández',
    pozicija: 'vezni',
    datum_rodjenja: '07.08.1996.',
    mesto_rodjenja: 'Sevilla (Španija)',
    visina: '1.79',
    vrednost: '9m',
    slika: 'CEBALLOS_carita_380x501.png',
    biografija: `Daniel Ceballos Fernández je španski vezista poznat po kontroli igre i tehničkim sposobnostima. 
       Rođen 1996. godine u Sevilli, nastupao je za Real Betis i Real Madrid. Ceballos je talentovan u 
       kreiranju prilika i distribuciji lopte u sredini terena.`,
    klubovi: [
      { ime: "Real Betis", od: "2014", do: "2017" },
      { ime: "Real Madrid", od: "2017", do: "danas" }
    ],
    statistika: { utakmice: 60, golovi: 5, asistencije: 7 },
    trofeji: ["La Liga 2019/20", "Superkup Španije 2017, 2020"]
  },
  {
    id: 17,
    ime: 'Arda Güler',
    pozicija: 'vezni',
    datum_rodjenja: '25.02.2005.',
    mesto_rodjenja: 'Ankara (Turska)',
    visina: '1.75',
    vrednost: '15m',
    slika: 'ARDA_carita_380x501.png',
    biografija: `Arda Güler je turski mladi vezista i jedan od najperspektivnijih talenata. Rođen 2005. godine u Ankari, 
       svoju karijeru započeo je u Fenerbahceu pre dolaska u Real Madrid. Poznat je po kreativnosti, preciznom pasu 
       i sposobnosti da razigrava protivničku odbranu.`,
    klubovi: [
      { ime: "Fenerbahçe", od: "2020", do: "danas" }
    ],
    statistika: { utakmice: 20, golovi: 3, asistencije: 4 },
    trofeji: ["Turski kup 2022"]
  },
  {
    id: 18,
    ime: 'Vinicius Paixao de Oliveira Junior',
    pozicija: 'napadač',
    datum_rodjenja: '12.07.2000.',
    mesto_rodjenja: 'São Gonçalo (Brazil)',
    visina: '1.76',
    vrednost: '150m',
    slika: 'VINICIUS_carita_380x501.png',
    biografija: `Vinicius Paixao de Oliveira Junior je brazilski napadač Real Madrida, poznat po brzini, driblingu 
       i sposobnosti da postiže ključne golove. Rođen 2000. godine u Rio de Janeiru, karijeru je započeo 
       u Flamengo, pre nego što je prešao u Real Madrid. Vinicius je ključan za ofanzivu i napade iz dubine.`,
    klubovi: [
      { ime: "Flamengo", od: "2017", do: "2018" },
      { ime: "Real Madrid", od: "2018", do: "danas" }
    ],
    statistika: { utakmice: 120, golovi: 35, asistencije: 20 },
    trofeji: ["La Liga 2019/20, 2021/22", "Liga šampiona 2021/22"]
  },
  {
    id: 19,
    ime: 'Rodrygo Goes',
    pozicija: 'napadač',
    datum_rodjenja: '09.01.2001.',
    mesto_rodjenja: 'Osasco (Brazil)',
    visina: '1.74',
    vrednost: '100m',
    slika: 'RODRYGO_carita_380x501.png',
    biografija: `Rodrygo Goes je brazilski ofanzivni igrač poznat po brzini, driblingu i preciznom završetku. 
       Rođen 2001. godine u Osascu, nastupao je za Santos pre dolaska u Real Madrid. Rodrygo je važan 
       za kontranapade i stvaranje gol prilika.`,
    klubovi: [
        { ime: "Santos", od: "2017", do: "2019" },
        { ime: "Real Madrid", od: "2019", do: "danas" }
    ],
    statistika: { utakmice: 80, golovi: 20, asistencije: 15 },
    trofeji: ["La Liga 2019/20, 2021/22", "Liga šampiona 2021/22"]
},
{
    id: 20,
    ime: 'Joselu Mato',
    pozicija: 'napadač',
    datum_rodjenja: '27.03.1990.',
    mesto_rodjenja: 'Stuttgart (Nemačka)',
    visina: '1.91',
    vrednost: '5m',
    slika: 'JOSELU_carita_380x501.png',
    biografija: `Joselu Mato je španski napadač poznat po snazi, igri glavom i sposobnosti da završava akcije. 
       Rođen 1990. godine u Stuttgartu, karijeru je gradio kroz Sporting Gijón, Valensiju i Deportivo Alavés 
       pre nego što se vratio u Real Madrid. Poznat je po profesionalizmu i preciznosti u šesnaestercu.`,
    klubovi: [
        { ime: "Sporting Gijón", od: "2008", do: "2010" },
        { ime: "Real Madrid B", od: "2010", do: "2011" },
        { ime: "Real Madrid", od: "2011", do: "2015" },
        { ime: "Valencia", od: "2015", do: "2016" },
        { ime: "Deportivo Alavés", od: "2016", do: "2017" },
        { ime: "Espanyol", od: "2017", do: "2019" },
        { ime: "Real Madrid", od: "2019", do: "danas" }
    ],
    statistika: { utakmice: 150, golovi: 45, asistencije: 12 },
    trofeji: ["La Liga 2011/12", "Liga šampiona 2011/12"]
},
{
    id: 21,
    ime: 'Brahim Díaz',
    pozicija: 'napadač',
    datum_rodjenja: '03.08.1999.',
    mesto_rodjenja: 'Malaga (Španija)',
    visina: '1.70',
    vrednost: '20m',
    slika: 'BRAHIM_carita_380x501.png',
    biografija: `Brahim Díaz je španski ofanzivni igrač, poznat po brzini, driblingu i sposobnosti da probija odbranu. 
       Rođen 1999. godine u Malagi, nastupao je za Manchester City i AC Milan pre dolaska u Real Madrid. 
       Brahim je kreativan igrač koji stvara prilike i doprinosi napadu tima.`,
    klubovi: [
        { ime: "Manchester City", od: "2016", do: "2019" },
        { ime: "Real Madrid", od: "2019", do: "2021" },
        { ime: "AC Milan (pozajmica)", od: "2020", do: "2021" },
        { ime: "Real Madrid", od: "2021", do: "danas" }
    ],
    statistika: { utakmice: 60, golovi: 15, asistencije: 10 },
    trofeji: ["La Liga 2019/20, 2021/22", "Liga šampiona 2021/22"]
}
]



export default igraci

/* {igraci.map(({id, ime , datum_rodjenja, mesto_rodjenja, visina, vrednost,slika}) =>{
    <img alt="slika" src = {"../slike/" + slika } />
})} */