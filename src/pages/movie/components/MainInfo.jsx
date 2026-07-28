import { Heart } from "lucide-react";

import {
  ORIGINAL_URL,
  W500_URL,
  YOUTUBE_EMBED_URL,
  NO_IMG,
} from "../../constants/imgBaseUrl";

export default function MainInfo({
  movie,

  handleFavorite,

  isFavorite,

  trailerKey,

  showTrailer,

  setShowTrailer,
}) {
  return (
    <main
      className="
        min-h-screen
        bg-black
        text-white
      "
    >
      {/* 배경 */}

      <section
        className="
          relative

          h-[45vh]

          sm:h-[55vh]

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
      />

      {/* 상세 영역 */}

      <section
        className="
          px-5

          sm:px-10

          lg:px-20

          xl:px-[200px]

          -mt-24

          sm:-mt-32

          relative

          z-10
        "
      >
        <div
          className="
            flex

            flex-col

            md:flex-row

            gap-8

            lg:gap-14
          "
        >
          {/* 포스터 */}

          <img
            src={movie.poster_path ? `${W500_URL}${movie.poster_path}` : NO_IMG}
            alt={movie.title}
            className="
              w-[200px]

              sm:w-[260px]

              lg:w-[340px]

              rounded-2xl

              shadow-2xl

              shrink-0
            "
          />

          {/* 정보 */}

          <div
            className="
              max-w-[900px]
            "
          >
            {/* 제목 + 좋아요 */}

            <div
              className="
                flex

                items-center

                gap-5

                mb-5
              "
            >
              <h1
                className="
                  text-3xl

                  sm:text-4xl

                  lg:text-5xl

                  font-bold
                "
              >
                {movie.title}
              </h1>

              <button
                onClick={handleFavorite}
                className="
                  w-12

                  h-12

                  rounded-full

                  border

                  border-white/30

                  bg-black/30

                  flex

                  items-center

                  justify-center

                  hover:scale-110

                  transition
                "
              >
                <Heart
                  size={30}
                  className={
                    isFavorite ? "fill-[#FF2F6E] text-[#FF2F6E]" : "text-white"
                  }
                />
              </button>
            </div>

            {/* 영화 정보 */}

            <div
              className="
                flex

                flex-wrap

                gap-5

                text-lg

                text-white/80
              "
            >
              <span>⭐ {movie.vote_average?.toFixed(1)}</span>

              <span>📅 {movie.release_date}</span>

              {movie.runtime && <span>⏱ {movie.runtime}분</span>}
            </div>

            {/* 장르 */}

            <div
              className="
                flex

                flex-wrap

                gap-3

                mt-6
              "
            >
              {movie.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="
                      px-4

                      py-2

                      rounded-full

                      bg-[#FF2F6E]

                      text-sm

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

                text-lg

                leading-relaxed

                text-white/80
              "
            >
              {movie.overview || "등록된 줄거리가 없습니다."}
            </p>

            {/* 예고편 버튼 */}

            {trailerKey && (
              <button
                onClick={() => setShowTrailer(true)}
                className="
                    mt-10

                    px-8

                    py-4

                    rounded-xl

                    bg-[#FF2F6E]

                    font-bold

                    hover:bg-[#ff1058]

                    transition
                  "
              >
                ▶ 예고편 보기
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 예고편 모달 */}

      {showTrailer && (
        <div
          className="
              fixed

              inset-0

              bg-black/90

              z-50

              flex

              items-center

              justify-center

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
            <button
              onClick={() => setShowTrailer(false)}
              className="
                  absolute

                  -top-12

                  right-0

                  text-4xl

                  text-white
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
              src={`${YOUTUBE_EMBED_URL}${trailerKey}?autoplay=1`}
              title={movie.title}
              allow="
                  autoplay;
                  encrypted-media
                "
              allowFullScreen
            />
          </div>
        </div>
      )}
    </main>
  );
}
