import masaanHeroSliderVideo from "../assets/MASAAN/Masaan.mp4";
import dhanakHeroSliderVideo from "../assets/DHANAK/dhanak.mp4";
import siyaHeroSliderVideo from "../assets/SIYA/siyatrailer.mp4";
import newtonHeroSliderVideo from "../assets/slider/newton.mp4";
import loveHostelPoster from "../assets/images/movieposter/Love-Hostel.jpg";
import loveHostelCatalogVideo from "../assets/LOVE-HOSTEL/lovehostal.mp4";
import xPastIsPresentPoster from "../assets/images/movieposter/X-Past-Is-Present.jpg";
import xPastIsPresentCatalogVideo from "../assets/X-PAST-IS-PRESENT/X-Past-Is-Present.mp4";
import rukhPoster from "../assets/images/movieposter/rukh.jfif";
import rukhCatalogVideo from "../assets/RUKH/Rukh-web.mp4";
import twdPoster from "../assets/images/movieposter/Tryst-with-Destiny.jpg";
import twdCatalogVideo from "../assets/TRYST-WITH-DESTINY/TWD.mp4";
import waitingPoster from "../assets/images/movieposter/Waiting.jpg";
import waitingCatalogVideo from "../assets/WAITING/Waiting.mp4";
import masaanPoster from "../assets/images/masaan-poster.jpg";
import dhanakPoster from "../assets/images/dhanak-poster.jpg";
import siyaPoster from "../assets/images/siya-poster.jpg";
import newtonPoster from "../assets/images/newton-poster.png";

export const sliderVideos = [
  loveHostelCatalogVideo,
  xPastIsPresentCatalogVideo,
  rukhCatalogVideo,
  twdCatalogVideo,
  waitingCatalogVideo,
];

const previews = import.meta.glob("../assets/hero-previews/*.{mp4,webp}", {
  eager: true,
  import: "default",
});

export const slides = [
  { title: "Love Hostel", slug: "love-hostel", kicker: "A ZEE5 ORIGINAL FILM", date: "2022 RELEASE", image: loveHostelPoster },
  { title: "X - Past Is Present", slug: "x-past-is-present", kicker: "A DRISHYAM FILMS PRESENTATION", date: "2015 RELEASE", image: xPastIsPresentPoster },
  { title: "Rukh", slug: "rukh", kicker: "A DRISHYAM FILMS PRESENTATION", date: "2017 RELEASE", image: rukhPoster },
  { title: "TWD", slug: "tryst-with-destiny", kicker: "TRYST WITH DESTINY", date: "2020 RELEASE", image: twdPoster },
  { title: "Waiting", slug: "waiting", kicker: "A DRISHYAM FILMS PRESENTATION", date: "2016 RELEASE", image: waitingPoster },
].map(slide => {
  const base = `../assets/hero-previews/${slide.slug}`;
  return {
    ...slide,
    poster: previews[base + ".webp"],
    mobilePreview: previews[base + "-mobile.mp4"],
    preview: previews[base + ".mp4"],
  };
});

export function getHomeContent(settings = {}) {
  const home = settings.home || {};
  const bannerSetting = Array.isArray(home.bannerSlides) ? home.bannerSlides : [];
  const videoSetting = Array.isArray(home.videoSection?.films) ? home.videoSection.films : [];

  const bannerSlides = (bannerSetting.length ? bannerSetting : slides).map((slide, index) => {
    const fallback = slides.find((item) => item.slug === slide.slug) || slides[index] || {};
    return {
    ...fallback,
    ...slide,
    poster: slide.poster || fallback.poster,
    preview: slide.preview || fallback.preview,
    mobilePreview: slide.mobilePreview || fallback.mobilePreview,
    };
  });

  const videoFilms = (videoSetting.length ? videoSetting : films).map((film, index) => {
    const fallback = films.find((item) => item.title.toLowerCase() === film.title?.toLowerCase()) || films[index] || {};
    return {
    ...fallback,
    ...film,
    video: film.video || fallback.video,
    mobileVideoScale: film.mobileVideoScale || fallback.mobileVideoScale,
    detailPath: film.detailPath || fallback.detailPath,
    };
  });

  return {
    bannerSlides,
    ourStory: home.ourStory || {},
    videoSection: {
      enabled: home.videoSection?.enabled !== false,
      films: videoFilms,
    },
    contact: home.contact || {},
  };
}

// Mobile cover scale excludes the black bars encoded in each source video.
export const films = [
  {
    title: "MASAAN",
    trailerUrl: "https://www.youtube.com/watch?v=SKJfBo3xMW0",
    genre: "Drama",
    image: masaanPoster,
    year: "2015",
    director: "Neeraj Ghaywan",
    award: "A DRISHYAM FILMS RELEASE",
    acclaim: [
      "FIPRESCI PRIZE · CANNES",
      "PRIX DE L'AVENIR · CANNES",
      "NATIONAL FILM AWARD · BEST DEBUT FILM",
      "FILMFARE AWARD · BEST DEBUT DIRECTOR",
    ],
    video: masaanHeroSliderVideo,
    mobileVideoScale: 1.05,
  },
  {
    title: "SIYA",
    trailerUrl: "https://www.youtube.com/watch?v=fYhbW4I-Lwc",
    genre: "Drama",
    image: siyaPoster,
    year: "2022",
    director: "Manish Mundra",
    award: "A DRISHYAM FILMS RELEASE",
    acclaim: [
      "UK ASIAN FILM FESTIVAL · BEST DEBUT DIRECTOR",
      "JAGRAN FILM FESTIVAL · BEST FEATURE FILM",
      "JAGRAN FILM FESTIVAL · BEST DIRECTOR",
    ],
    video: siyaHeroSliderVideo,
    mobileVideoScale: 1.36,
  },
  {
    title: "DHANAK",
    trailerUrl: "https://www.youtube.com/watch?v=7uSpaly_8JQ",
    genre: "Drama",
    image: dhanakPoster,
    year: "2016",
    director: "Nagesh Kukunoor",
    award: "A DRISHYAM FILMS RELEASE",
    acclaim: [
      "GRAND PRIX · BERLINALE GENERATION KPLUS",
      "NATIONAL FILM AWARD · BEST CHILDREN'S FILM",
      "GRAND PRIX · MONTREAL CHILDREN'S FESTIVAL",
      "BEST CHILDREN'S FEATURE · CINEMA IN SNEAKERS, POLAND",
    ],
    video: dhanakHeroSliderVideo,
    mobileVideoScale: 1.34,
  },
  {
    title: "NEWTON",
    trailerUrl: "https://www.youtube.com/watch?v=yU6zMPFd4UU",
    genre: "Drama",
    image: newtonPoster,
    year: "2017",
    director: "Amit V. Masurkar",
    award: "A DRISHYAM FILMS RELEASE",
    acclaim: [
      "CICAE ART CINEMA AWARD · BERLINALE FORUM",
      "NATIONAL FILM AWARD · BEST HINDI FILM",
      "ASIA PACIFIC SCREEN AWARDS · BEST SCREENPLAY",
      "ASIA PACIFIC SCREEN AWARDS · BEST ACTOR",
    ],
    video: newtonHeroSliderVideo,
    mobileVideoScale: 1.27,
  },
];
