/**
 * Representative photos for the eight administrative divisions.
 *
 * Every image is stored locally under /divisions and is credited here so the
 * local-newspapers page can show the required attribution without linking to
 * an unverified mirror. Public-domain images have no license link.
 */
export const divisionImages = {
  dhaka: {
    src: '/divisions/dhaka.jpg',
    alt: 'Lalbagh Fort in Dhaka',
    credit: 'Shmunmun',
    license: 'Public domain',
    licenseUrl: null,
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Dhaka_Lalbagh_Fort_5.JPG',
  },
  chattogram: {
    src: '/divisions/chattogram.jpg',
    alt: 'Sunset over Patenga beach in Chattogram',
    credit: 'Nafiur14',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Patenga_sea_beach_001.jpg',
  },
  rajshahi: {
    src: '/divisions/rajshahi.jpg',
    alt: 'Padma River and the Rajshahi city skyline',
    credit: 'Sakib8785',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Padma_River_near_Rajshahi_city_(6).jpg',
  },
  khulna: {
    src: '/divisions/khulna.jpg',
    alt: 'A river dolphin in the Sundarbans waters near Khulna',
    credit: 'Bongogirl',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Sundarban,Khulna_(2).jpg',
  },
  barishal: {
    src: '/divisions/barishal.jpg',
    alt: 'A ferry crossing the river from Barishal toward Kuakata',
    credit: 'Shahnoor Habib Munmun',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Ferry_to_go_from_Barishal_to_Kuakata_Bangladesh.JPG',
  },
  sylhet: {
    src: '/divisions/sylhet.jpg',
    alt: 'Jaflong river and hills in Sylhet',
    credit: 'Derived Constant',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Jaflong,_Sylhet_(2025).jpg',
  },
  rangpur: {
    src: '/divisions/rangpur.jpg',
    alt: 'Tajhat Palace in Rangpur',
    credit: 'Cerium4B',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Tajhat_Palace_Rangpur_City.jpg',
  },
  mymensingh: {
    src: '/divisions/mymensingh.jpg',
    alt: 'The Brahmaputra River seen from Zainul Abedin Park in Mymensingh',
    credit: 'Lahsim Niasoh',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Brahmaputra_River_view_from_Zainul_Abedin_Park,_Mymensingh.jpg',
  },
}

/**
 * Shared card styling for menu/dropdown division tiles. The local image is
 * combined with a dark gradient so labels stay readable over every photo.
 */
export const getDivisionBackgroundStyle = (divisionId) => {
  const image = divisionImages[divisionId]
  if (!image) return undefined

  return {
    backgroundColor: '#171a18',
    backgroundImage: `linear-gradient(135deg, rgba(18, 21, 19, 0.9) 0%, rgba(18, 21, 19, 0.66) 55%, rgba(18, 21, 19, 0.38) 100%), url("${image.src}")`,
    backgroundPosition: 'center',
    backgroundSize: 'cover',
  }
}

export const getDivisionImageCredit = (divisionId) => {
  const image = divisionImages[divisionId]
  if (!image) return undefined
  return `${image.alt} — ${image.credit}${image.license ? ` (${image.license})` : ''}`
}

export default divisionImages
