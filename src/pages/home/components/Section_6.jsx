import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { getGenres, getMoviesByGenre } from "../../../api/movieApi";
import { W500_URL, NO_IMG } from "../../../constants/imgBaseUrl";

export default function Section_6() {
  const [genres, setGenres] = useState([]);
  const [movies, setMovies] = useState([]);

  const [activeGenre, setActiveGenre] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const genreData = await getGenres();

      setGenres(genreData.genres);

      // 처음 보여줄 장르
      const first = genreData.genres[0];

      setActiveGenre(first.id);

      const movieData = await getMoviesByGenre(first.id);

      setMovies(movieData.results);
    };

    fetchData();
  }, []);

  const selectGenre = async (id) => {
    setActiveGenre(id);

    const data = await getMoviesByGenre(id);

    setMovies(data.results);
  };

  return (
    <section
      className="
        text-white
        px-5
        sm:px-10
        lg:px-20
        xl:px-[200px]
        py-20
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
        🎭 장르별 영화 추천
      </h2>

      {/* 장르 버튼 */}

      <div
        className="
          flex
          gap-3
          flex-wrap
          mb-10
        "
      >
        {genres.map((genre) => (
          <button
            key={genre.id}
            onClick={() => selectGenre(genre.id)}
            className={`
              px-5
              py-2
              rounded-full
              font-semibold
              transition

              ${
                activeGenre === genre.id
                  ? "bg-[#FF2F6E] text-white"
                  : "bg-white/10 text-white/70 hover:bg-white/20"
              }

            `}
          >
            {genre.name}
          </button>
        ))}
      </div>

      {/* 영화 목록 */}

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
