import { useEffect, useState } from "react";
import { getTrendingMovies } from "../../../api/movieApi";
import { W500_URL, NO_IMG } from "../../../constants/imgBaseUrl";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Link } from "react-router-dom";

export default function TrendingSection() {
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
        px-5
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
          mb-6
        "
      >
        🔥 TRENDING TODAY
      </h2>

      <div
        className="
          ml-2
          pl-2
        "
      >
        <Swiper
          slidesPerView={2}
          spaceBetween={20}
          grabCursor={true}
          breakpoints={{
            640: {
              slidesPerView: 3,
              spaceBetween: 20,
            },

            1024: {
              slidesPerView: 5,
              spaceBetween: 24,
            },
          }}
        >
          {movies.map((movie, index) => (
            <SwiperSlide key={movie.id}>
              <Link to={`/movie/${movie.id}`}>
                <div
                  className="
                  relative
                  group
                  cursor-grab
                  active:cursor-grabbing
                  pl-5
                  hover:text-[#FF2F6E]
                  transition
                "
                >
                  {/* 순위 */}
                  <span
                    className="
                    absolute
                    left-1
                    bottom-7
                    z-20
                    text-[32px]
                    sm:text-[40px]
                    lg:text-[50px]
                    font-black
                    text-white
                    leading-none
                  "
                  >
                    {index + 1}
                  </span>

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
                    transition
                    duration-300
                    
                  "
                  />

                  {/* 제목 */}
                  <h3
                    className="
                    mt-5
                    text-sm
                    font-semibold
                    truncate
                    
                  "
                  >
                    {movie.title}
                  </h3>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
