import { useState } from "react";
import { getPopular, getGenres } from "../../../api/movieApi";
import { ORIGINAL_URL } from "../../../constants/imgBaseUrl";
import { Link } from "react-router-dom";

export default function RandomMovieSection() {
  const [movie, setMovie] = useState(null);
  const [genres, setGenres] = useState([]);

  const handleRandomMovie = async () => {
    const [movieData, genreData] = await Promise.all([
      getPopular(),
      getGenres(),
    ]);

    const randomIndex = Math.floor(Math.random() * movieData.results.length);

    setGenres(genreData.genres);
    setMovie(movieData.results[randomIndex]);
  };

  return (
    <section
      className="
        px-5
        lg:px-20
        xl:px-[200px]
        py-12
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
        🎲 랜덤 영화 추천
      </h2>

      <div
        className="
          relative

          min-h-[450px]

          lg:min-h-[400px]

          rounded-2xl

          overflow-hidden

          bg-zinc-900
        "
        style={
          movie
            ? {
                background: `
                  linear-gradient(
                    rgba(0,0,0,.3),
                    rgba(0,0,0,.85)
                  ),
                  url(${ORIGINAL_URL}${movie.backdrop_path})
                  center / cover no-repeat
                `,
              }
            : {}
        }
      >
        {/* 빈 상태 */}

        {!movie && (
          <div
            className="
              h-[450px]

              flex

              flex-col

              items-center

              justify-center

              text-white/50
            "
          >
            <p
              className="
                mb-5

                text-lg
              "
            >
              랜덤 영화를 추천받아보세요 🍿
            </p>

            <button
              onClick={handleRandomMovie}
              className="
                px-8

                py-3

                rounded-xl

                bg-[#FF2F6E]

                text-white

                font-bold

                transition

                hover:bg-[#ff1058]
              "
            >
              🎲 랜덤 추천 받기
            </button>
          </div>
        )}

        {/* 영화 표시 */}

        {movie && (
          <div
            className="
              p-6

              lg:p-8

              min-h-[450px]

              lg:min-h-[400px]

              flex

              flex-col

              justify-end
            "
          >
            {/* 영화 정보 */}

            <div
              className="
                max-w-[600px]

                pb-20

                lg:pb-10
              "
            >
              {/* 제목 */}

              <h3
                className="
                  text-2xl

                  sm:text-3xl

                  font-bold
                "
              >
                {movie.title}
              </h3>

              {/* 장르 */}

              <div
                className="
                  flex
                  flex-wrap
                  gap-2
                  my-3
                "
              >
                {movie.genre_ids?.map((id) => {
                  const genre = genres.find((genre) => genre.id === id);

                  return (
                    genre && (
                      <span
                        key={id}
                        className="
                          px-3
                          py-1
                          rounded-full
                          bg-white/20
                          text-sm
                          text-white
                        "
                      >
                        {genre.name}
                      </span>
                    )
                  );
                })}
              </div>

              {/* 줄거리 */}

              <p
                className="
                  text-white/70
                  text-sm
                  leading-relaxed
                  line-clamp-3
                "
              >
                {movie.overview ? movie.overview : "줄거리 정보가 없습니다."}
              </p>
            </div>

            {/* 버튼 */}

            <div
              className="
                absolute
                bottom-5
                right-5
                flex
                flex-row
                gap-3
              "
            >
              <button
                onClick={handleRandomMovie}
                className="
                  px-4
                  py-2
                  text-sm
                  rounded-lg
                  bg-[#FF2F6E]
                  text-white
                  font-bold
                  transition
                  hover:bg-[#c4003b]
                "
              >
                🎲 다시 추천
              </button>

              <Link
                to={`/movie/${movie.id}`}
                className="
                px-4
                py-2
                text-sm
                rounded-lg
                bg-white
                font-bold
                transition
                hover:bg-gray-300
              "
              >
                <span className="text-black">자세히 보기 →</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
