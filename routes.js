// Shared by the storefront and the local server so direct links survive a reload.
const storePaths = Object.freeze({
 anasayfa: '/',
 koleksiyon: '/tum-urunler',
 abaya: '/abaya',
 elbise: '/elbise',
 takim: '/takim',
 dis: '/dis-giyim',
 'urun-0': '/urun/ithal-tasli-abaya',
 'urun-14': '/urun/jakarli-ikili-takim',
 'urun-1': '/urun/tas-islemeli-abaya',
 'urun-8': '/urun/katli-uzun-elbise',
 'urun-2': '/urun/duz-kesim-abaya',
 'urun-22': '/urun/desenli-kaban',
 'urun-11': '/urun/desenli-trenckot',
 'urun-3': '/urun/inci-detayli-abaya',
 'urun-4': '/urun/islemeli-kirmizi-abaya',
 'urun-15': '/urun/dugmeli-ikili-takim',
 'urun-19': '/urun/kusakli-firfirli-elbise',
 'urun-21': '/urun/volanli-uzun-elbise'
})
if (typeof module !== 'undefined') module.exports = storePaths
