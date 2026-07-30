import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { getTopRated } from "../../../api/movieApi";
import { W500_URL, NO_IMG } from "../../../constants/imgBaseUrl";

export default function Section_4() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      const data = await getTopRated();

      setMovies(data.results);
    };

    fetchMovies();
  }, []);

  return (
    <section
      className="
        text-white
        px-5
        sm:px-10
        lg:px-20
        xl:px-[200px]
        py-30
      "
    >
      <h2
        className="
          text-2xl
          lg:text-4xl
          font-bold
          mb-8
        "
      >
        ⭐ 평점 높은 영화
      </h2>

      <Swiper
        spaceBetween={20}
        slidesPerView={2}
        breakpoints={{
          480: {
            slidesPerView: 2.5,
          },

          640: {
            slidesPerView: 3,
          },

          768: {
            slidesPerView: 4,
          },

          1024: {
            slidesPerView: 5,
          },

          1280: {
            slidesPerView: 6,
          },
        }}
        grabCursor={true}
      >
        {movies.map((movie) => (
          <SwiperSlide key={movie.id}>
            <Link to={`/movie/${movie.id}`}>
              <div
                className="
                  cursor-pointer
                  group
                "
              >
                <img
                  src={
                    movie.poster_path
                      ? `${W500_URL}${movie.poster_path}`
                      : NO_IMG
                  }
                  alt={movie.title}
                  className="
                    w-full
                    aspect-[2/3]
                    object-cover
                    rounded-xl
                    shadow-lg
                    group-hover:scale-105
                    transition
                    duration-300
                  "
                />

                <h3
                  className="
                    mt-3
                    font-semibold
                    text-sm
                    lg:text-base
                    truncate
                    group-hover:text-[#FF2F6E]
                    transition
                  "
                >
                  {movie.title}
                </h3>

                <p
                  className="
                    mt-1
                    text-sm
                    text-white/60
                  "
                >
                  <span className="text-yellow-200">⭐</span>{" "}
                  {movie.vote_average?.toFixed(1)}
                </p>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
