import { useEffect, useState } from "react";
import { getPopular, getMovieVideos, getGenres } from "../../../api/movieApi";
import {
  ORIGINAL_URL,
  W500_URL,
  YOUTUBE_EMBED_URL,
} from "../../../constants/imgBaseUrl";
import { Link } from "react-router-dom";

export default function HeroSection() {
  const [movie, setMovie] = useState();
  const [genres, setGenres] = useState([]);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getPopular();

      const genreData = await getGenres();

      setGenres(genreData.genres);

      const popularMovie = data.results[0];

      const videoData = await getMovieVideos(popularMovie.id);

      const trailer =
        videoData.results.find(
          (video) => video.site === "YouTube" && video.type === "Trailer",
        ) || videoData.results.find((video) => video.site === "YouTube");

      setMovie({
        ...popularMovie,
        trailerKey: trailer?.key,
      });
    };

    fetchData();
  }, []);

  if (!movie) return;

  return (
    <section
      style={{
        background: `
          linear-gradient(
            rgba(0,0,0,.4),
            rgba(0,0,0,.9)
          ),

          url(${ORIGINAL_URL}${movie.backdrop_path})

          center / cover no-repeat
        `,
      }}
      className="
        h-[80vh]
        px-5
        lg:px-20
        xl:px-[200px]
        relative
      "
    >
      <div
        className="
          absolute
          bottom-[40px]
          sm:bottom-[70px]
          lg:bottom-[100px]
          left-5
          lg:left-20
          xl:left-[200px]
          flex
          flex-col
          lg:flex-row
          gap-5
          lg:gap-10
          max-w-[1000px]
        "
      >
        {/* 포스터 */}

        <img
          src={`${W500_URL}${movie.poster_path}`}
          alt={movie.title}
          className="
            w-[190px]
            sm:w-[230px]
            lg:w-[300px]
            rounded-xl
            object-cover
          "
        />

        {/* 영화 정보 */}

        <div
          className="
            max-w-[700px]

            flex

            flex-col

            justify-end
          "
        >
          {/* 제목 */}

          <h2
            className="
              text-[30px]

              sm:text-[40px]

              lg:text-[55px]


              font-semibold
            "
          >
            {movie.title}
          </h2>

          {/* 장르 */}

          <div
            className="
              flex

              gap-2

              flex-wrap

              mb-3
            "
          >
            {movie.genre_ids?.map((id) => {
              const genre = genres.find((genre) => genre.id === id);

              return genre ? (
                <span
                  key={id}
                  className="
                      px-3.5
                      py-1.5
                      mt-3
                      rounded-full
                      text-sm
                      bg-white/20
                      backdrop-blur-sm
                      text-white
                    "
                >
                  {genre.name}
                </span>
              ) : null;
            })}
          </div>

          {/* 줄거리 */}

          <p
            className="
              text-[14px]
              lg:text-[16px]
              text-white/70
              max-w-[500px]
              mt-4
              mb-8
            "
          >
            {movie.overview
              ? movie.overview.slice(0, 80) + "..."
              : "줄거리 정보가 없습니다."}
          </p>

          {/* 버튼 */}

          <div
            className="
              flex
              gap-4
              flex-wrap
            "
          >
            <button
              onClick={() => setShowTrailer(true)}
              className="
                px-8
                py-4
                rounded-xl
                text-white
                border
                border-white
                font-bold
                transition
                duration-300
                hover:bg-[#FF2F6E]
                hover:border-[#FF2F6E]
              "
            >
              ▶ 예고편 보기
            </button>

            <Link
              to={`/movie/${movie.id}`}
              className="
                px-8
                py-4
                rounded-xl
                text-white
                border
                border-white
                font-bold
                transition
                duration-300
                hover:bg-[#FF2F6E]
                hover:border-[#FF2F6E]
              "
            >
              자세히 보기 →
            </Link>
          </div>
        </div>
      </div>

      {/* 예고편 모달 */}

      {showTrailer && movie.trailerKey && (
        <div
          className="
              fixed

              inset-0


              bg-black/90


              flex

              items-center

              justify-center


              z-50


              px-5
            "
          onClick={() => setShowTrailer(false)}
        >
          <div
            className="
                relative

                w-full

                max-w-5xl

                aspect-video
              "
            onClick={(e) => e.stopPropagation()}
          >
            {/* 닫기 */}

            <button
              onClick={() => setShowTrailer(false)}
              className="
                  absolute

                  -top-12

                  right-0

                  text-white

                  text-4xl

                  hover:text-[#FF2F6E]
                "
            >
              ×
            </button>

            <iframe
              className="
                  w-full

                  h-full


                  rounded-xl
                "
              src={`${YOUTUBE_EMBED_URL}${movie.trailerKey}?autoplay=1`}
              title={movie.title}
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}
