import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getDetail, getMovieVideos } from "../../api/movieApi";
import {
  ORIGINAL_URL,
  W500_URL,
  YOUTUBE_EMBED_URL,
  NO_IMG,
} from "../../constants/imgBaseUrl";

export default function Movie() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState();
  const [trailerKey, setTrailerKey] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const detail = await getDetail(id);

      const videos = await getMovieVideos(id);

      const trailer =
        videos.results.find(
          (video) => video.site === "YouTube" && video.type === "Trailer",
        ) || videos.results.find((video) => video.site === "YouTube");

      setMovie(detail);

      setTrailerKey(trailer?.key || "");
    };

    fetchData();
  }, [id]);

  if (!movie) return;

  return (
    <main
      className="
        min-h-screen
        bg-black
        text-white
      "
    >
      {/* 배경 영역 */}

      <section
        className="
          relative
          h-[55vh]
          lg:h-[70vh]
        "
        style={{
          background: `
          linear-gradient(
          rgba(0,0,0,.2),
          rgba(0,0,0,1)
          ),
          url(${ORIGINAL_URL}${movie.backdrop_path})
          center / cover
          `,
        }}
      ></section>

      {/* 상세 정보 */}

      <section
        className="
          px-5
          lg:px-20
          xl:px-[200px]

          -mt-32

          relative
          z-10
        "
      >
        <div
          className="
            flex
            flex-col
            lg:flex-row

            gap-8
          "
        >
          {/* 정보 */}

          <div
            className="
              max-w-[900px]
              pt-2
            "
          >
            <h1
              className="
                text-3xl
                sm:text-4xl
                lg:text-6xl

                font-bold
                mb-3
              "
            >
              {movie.title}
            </h1>

            {/* 포스터 */}

            <img
              src={
                movie.poster_path ? `${W500_URL}${movie.poster_path}` : NO_IMG
              }
              alt={movie.title}
              className="
              w-[180px]
              sm:w-[220px]
              lg:w-[280px]

              rounded-xl

              shadow-2xl
            "
            />

            {/* 메타 정보 */}

            <div
              className="
                flex
                flex-wrap

                gap-4

                mt-5

                text-sm

                opacity-80
              "
            >
              <span>⭐ {movie.vote_average.toFixed(1)}</span>

              <span>📅 {movie.release_date}</span>

              <span>⏱ {movie.runtime}분</span>
            </div>

            {/* 장르 */}

            <div
              className="
                flex
                flex-wrap

                gap-2

                mt-6
              "
            >
              {movie.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="
                        px-3
                        py-1

                        rounded-full

                        bg-[#FF2F6E]

                        text-xs

                        font-semibold
                      "
                >
                  {genre.name}
                </span>
              ))}
            </div>

            {/* 줄거리 */}

            <p
              className="
                mt-8

                text-sm
                sm:text-base
                lg:text-lg

                leading-relaxed

                opacity-80
              "
            >
              {movie.overview || "등록된 줄거리가 없습니다."}
            </p>

            {/* 예고편 */}

            {trailerKey && (
              <a
                href={`${YOUTUBE_EMBED_URL}${trailerKey}`}
                target="_blank"
                rel="noreferrer"
                className="
                    inline-block

                    mt-8

                    px-8
                    py-3

                    rounded-lg

                    bg-[#FF2F6E]

                    font-bold

                    hover:bg-[#ff1058]

                    transition
                  "
              >
                ▶ 예고편 보기
              </a>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
