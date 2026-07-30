import { useEffect, useState } from "react";
import { getTrendingMovies } from "../../../api/movieApi";
import { W500_URL, NO_IMG } from "../../../constants/imgBaseUrl";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Link } from "react-router-dom";

export default function Section_2() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getTrendingMovies();

      setMovies(data.results);
    };

    fetchData();
  }, []);

  if (!movies.length) return;

  return (
    <section
      className="

        text-white

        px-5
        sm:px-10
        lg:px-20
        xl:px-[200px]

        py-12

        overflow-hidden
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
        🔥 TRENDING TODAY
      </h2>

      <Swiper
        slidesPerView={2}
        spaceBetween={20}
        grabCursor={true}
        breakpoints={{
          480: {
            slidesPerView: 2.5,
          },

          640: {
            slidesPerView: 3,
          },

          1024: {
            slidesPerView: 5,
          },

          1280: {
            slidesPerView: 6,
          },
        }}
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
                {/* 포스터 */}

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
                  "
                />

                {/* 제목 */}

                <h3
                  className="
                    mt-3
                    text-sm
                    lg:text-base
                    font-semibold
                    truncate
                    group-hover:text-[#FF2F6E]
                    transition
                  "
                >
                  {movie.title}
                </h3>

                {/* 평점 */}

                <p
                  className="
                    mt-1
                    text-sm
                    text-white/60
                  "
                >
                  <span className="text-yellow-200">⭐</span>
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
