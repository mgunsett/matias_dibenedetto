import { FaInstagram, FaEnvelope } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { IoMdStats } from 'react-icons/io'

//Hero
import polaco1 from '@assets/polaco1.webp'

import argentina from '@assets/argentina.webp'
import universitario from '@assets/escudo_univ.webp'
//Escudos trayectoria
import escudoAlmagro from '@assets/escudos/escudo_almagro.webp'
import escudoCentralCordoba from '@assets/escudos/escudo_centralcordoba.webp'
import escudoTemuco from '@assets/escudos/escudo_temuco.webp'
import escudoUniMardel from '@assets/escudos/escudo_unimardel.webp'
import escudoVillaSanCarlos from '@assets/escudos/escudo_villasancarlos.webp'
import escudoGimnasiaJujuy from '@assets/escudos/escudo_gimnasiajujuy.webp'
//Gallery
import image1 from '@assets/gallery/image1.webp'
import image2 from '@assets/gallery/image2.webp'
import image3 from '@assets/gallery/image3.webp'
import image4 from '@assets/gallery/image4.webp'
import image5 from '@assets/gallery/image5.webp'
import image6 from '@assets/gallery/image6.webp'
import image7 from '@assets/gallery/image7.webp'
import image8 from '@assets/gallery/image8.webp'
import image9 from '@assets/gallery/image9.webp'
import image10 from '@assets/gallery/image10.webp'
//Prensa
import logoInfobae from '@assets/prensa/infobae.webp'
import logoDepor from '@assets/prensa/depor.webp'
import logoRpp from '@assets/prensa/rpp.webp'
//Redes
import transfermkt from '@assets/contact2.svg'
import ledsports from '@assets/contact3.webp'
import moon from '@assets/contact4.webp'


// Edad a hoy, a partir de la fecha de nacimiento
const BIRTH = { day: 19, month: 11, year: 1992 }
function ageToday() {
  const now = new Date()
  const hadBirthday = now.getMonth() + 1 > BIRTH.month || (now.getMonth() + 1 === BIRTH.month && now.getDate() >= BIRTH.day)
  return now.getFullYear() - BIRTH.year - (hadBirthday ? 0 : 1)
}

const name = 'MATIAS'
const fullName = 'DI BENEDETTO'

export const playerData = {
  name,
  fullName,
  initials: `${name[0]}${fullName[0]}`,
  displayName: `${name} ${fullName}`,
  shortName: 'Matías Di Benedetto',
  lastName: 'Di Benedetto',
  number: 5,
  position: 'Defensa Central',
  positionShort: 'DC',
  nationality: 'Argentina',
  nationalityFlag: argentina,
  age: ageToday(),
  height: '1.84m',
  weight: '80kg',
  foot: 'Izquierdo',
  birthDate: '19 / 11 / 1992',
  birthPlace: 'José Mármol, Argentina',
  currentClub: 'Universitario',
  logoCurrentClub: universitario,
  image: polaco1,
  

  stats: [
    { label: 'Velocidad',      value: 90 },
    { label: 'Defensa',     value: 94 },
    { label: 'Regate',         value: 86 },
    { label: 'Pases Completos',    value: 87 },
    { label: 'Presión Alta',   value: 85 },
    { label: 'Visión de Juego',value: 89 },
  ],

  seasonStats: [
    { label: 'Partidos',    value: 49 },
    { label: 'Goles',       value: 2 },
    { label: 'Intercepciones', value: 5  },
    { label: 'Tiros al arco', value: 10  },
    { label: 'Min / Part.', value: "3.424'" },
    { label: 'Valoración', value: 7.6  },
    { label: 'Tarjetas rojas', value: 0, highlight: true },
  ],

  clubs: [
    {
      name:    'Universitario',
      country: 'Perú',
      years:   '2023 — Actualidad',
      logo:    universitario,
      titles:  ['Liga 1 2023', 'Liga 1 2024', 'Liga 1 2025'],
      info:    '',
    },
    {
      name:    'Central Córdoba',
      country: 'Argentina',
      years:   '2022',
      logo:    escudoCentralCordoba,
      titles:  [],
      info:    '',
    },
    {
      name:    'Deportes Temuco',
      country: 'Chile',
      years:   '2019 — 2022',
      logo:    escudoTemuco,
      titles:  [],
      info:    '',
    },
    {
      name:    'Gimnasia de Jujuy',
      country: 'Argentina',
      years:   '2018',
      logo:    escudoGimnasiaJujuy,
      titles:  [],
      info:    'Préstamo',
    },
    {
      name:    'Almagro',
      country: 'Argentina',
      years:   '2015 — 2018',
      logo:    escudoAlmagro,
      titles:  [],
      info:    '',
    },
    {
      name:    'Villa San Carlos',
      country: 'Argentina',
      years:   '2014 — 2015',
      logo:    escudoVillaSanCarlos,
      titles:  [],
      info:    '',
    },
    {
      name:    'Unión de Mar del Plata',
      country: 'Argentina',
      years:   '2014',
      logo:    escudoUniMardel,
      titles:  [],
      info:    '',
    },
  ],

  videos: [
    {
      id: 'v1',
      instagramId: 'DS3kqlVjokC',
      fullTitle: 'Jugadas destacadas 2025',
      club: 'Universitario',
      year: "'25",
      league: 'Liga 1 2025',
      cover: image4,
    },
    {
      id: 'v2',
      instagramId: 'DPANDAIjS8S',
      fullTitle: 'Gol y jugadas',
      club: 'Universitario',
      year: "'25",
      league: 'Liga 1 2025',
      cover: image5,
    },
    {
      id: 'v3',
      instagramId: 'C1iDaZ6uAYa',
      fullTitle: 'Highlight 2023',
      club: 'Universitario',
      year: "'23",
      league: 'Liga 1 2023',
      cover: image2,
    },
  ],

  // Pestañas de la galería: cada foto lleva la clave de su camiseta en `category`
  galleryTabs: [
    { key: 'crema', label: 'De crema' },
    { key: 'granate', label: 'De granate' },
  ],

  gallery: [
    { id: 2, src: image2, category: 'crema', alt: 'Matías Di Benedetto saca un pase largo con la zurda en Universitario' },
    { id: 10, src: image10, category: 'granate', alt: 'Matías Di Benedetto festeja en el vestuario de Universitario' },
    { id: 3, src: image3, category: 'crema', alt: 'Matías Di Benedetto salta para ganar de cabeza en el área' },
    { id: 9, src: image9, category: 'granate', alt: 'Matías Di Benedetto de espaldas con el 5, dando indicaciones' },
    { id: 5, src: image5, category: 'crema', alt: 'Matías Di Benedetto corre mano a mano con un rival' },
    { id: 4, src: image4, category: 'crema', alt: 'Matías Di Benedetto protege la pelota cuerpo a cuerpo' },
    { id: 8, src: image8, category: 'granate', alt: 'Matías Di Benedetto atento a la jugada en un partido de Copa Libertadores' },
    { id: 1, src: image1, category: 'crema', alt: 'Matías Di Benedetto sale con pelota dominada' },
    { id: 6, src: image6, category: 'granate', alt: 'Formación de Universitario en la Copa Libertadores' },
    { id: 7, src: image7, category: 'granate', alt: 'Matías Di Benedetto, el 5 de Universitario, de espaldas durante el partido' },
  ],

  // Notas de prensa. La primera es la destacada: lleva foto y resumen.
  press: [
    {
      outlet: 'Infobae',
      logo: logoInfobae,
      date: '06 Dic 2026',
      title: '"Fue un año difícil y estamos en otra final"',
      summary: 'Puso en valor la campaña de Universitario tras ganar la semifinal.',
      photo: image8,
      url: 'https://www.infobae.com/peru/deportes/2026/12/06/matias-di-benedetto-pone-en-valor-la-campana-de-universitario-en-la-liga-1-2026-fue-un-ano-dificil-y-estamos-en-otra-final/',
    },
    {
      outlet: 'Depor',
      logo: logoDepor,
      date: '23 Dic 2025',
      title: 'Universitario anunció la renovación de Matías di Benedetto: ¿Jugará como peruano en 2026?',
      url: 'https://depor.com/futbol-peruano/descentralizado/universitario-renovacion-de-di-benedetto-hasta-2027-siguen-tramites-para-su-nacionalizacion-y-jugar-como-peruano-noticia/',
    },
    {
      outlet: 'RPP',
      logo: logoRpp,
      date: '08 Dic 2023',
      title: "El 'Tano' se queda en Universitario: Matías Di Benedetto firmó su renovación para el centenario crema",
      url: 'https://rpp.pe/futbol/descentralizado/universitario-matias-di-benedetto-firmo-su-renovacion-para-el-centenario-crema-en-2024-noticia-1521349',
    },
  ],

  socialMedia: [
    {
      label: 'Instagram',
      icon: FaInstagram,
      iconBg: FaInstagram,
      handle: '@mati.dibenedetto',
      url: 'https://www.instagram.com/mati.dibenedetto/',
      hoverColor: '#E1306C',
      hoverGradient: 'insta-gradient',
    },
    {
      label: 'TransferMarkt',
      image: transfermkt,
      iconBg: IoMdStats,
      handle: '/matias-di-benedetto',
      url: 'https://www.transfermarkt.com.ar/matias-di-benedetto/profil/spieler/441344',
      hoverColor: '#2e73f2',
    },
  ],

  contact: [
    {
      title:      'Representante Deportivo',
      label:      'Moon Sports Group',
      image:       moon,
      handle:     '@moonsportsgroup_',
      for:        'Clubes y transferencias',
      url:        'https://www.instagram.com/moonsportsgroup_/',
      hoverColor: 'rgba(139,69,19,0.18)',
    },
    {
      title:      'Contacto Marketing',
      label:      'LED Sports',
      image: ledsports,
      handle:     '@_ledsports',
      for:        'Marcas y acciones comerciales',
      url:        'https://www.instagram.com/_ledsports/',
      hoverColor: 'rgba(212,168,75,0.18)',
    },
  ],
}
