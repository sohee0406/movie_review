import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { ACTOR_IMG, NO_IMG } from "../../../constants/imgBaseUrl";

export default function Actor({ credits }) {
  return (
    <section
      className="
        px-5
        sm:px-10
        lg:px-20
        xl:px-[200px]

        pb-20
      "
    >
      {/* 감독 정보 */}

      <div
        className="
          mt-12

          border-t

          border-white/20

          pt-8
        "
      >
        <h3
          className="
            text-2xl
            lg:text-3xl
            font-bold
            mb-5
          "
        >
          🎬 감독
        </h3>

        <div
          className="
            text-white/80
            text-lg
          "
        >
          {credits?.crew
            ?.filter((person) => person.job === "Director")
            .map((director) => (
              <span key={director.id}>{director.name}</span>
            ))}
        </div>
      </div>

      {/* 출연진 */}

      <div
        className="
          mt-12
        "
      >
        <h3
          className="
            text-2xl
            lg:text-3xl
            font-bold
            mb-6
          "
        >
          👥 출연진
        </h3>

        <Swiper
          spaceBetween={20}
          slidesPerView={2}
          grabCursor={true}
          freeMode={true}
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
              slidesPerView: 6,
            },

            1280: {
              slidesPerView: 8,
            },
          }}
          className="
            cursor-grab
            active:cursor-grabbing
          "
        >
          {credits?.cast?.slice(0, 15).map((actor) => (
            <SwiperSlide key={actor.id}>
              <div
                className="
                    text-center
                  "
              >
                <img
                  src={
                    actor.profile_path
                      ? `${ACTOR_IMG}${actor.profile_path}`
                      : NO_IMG
                  }
                  alt={actor.name}
                  className="
                      w-full

                      aspect-[3/4]

                      object-cover

                      rounded-xl

                      shadow-lg

                      bg-zinc-800
                    "
                />

                <p
                  className="
                      mt-3

                      text-sm

                      lg:text-base

                      font-semibold

                      truncate
                    "
                >
                  {actor.name}
                </p>

                <p
                  className="
                      mt-1

                      text-xs

                      lg:text-sm

                      text-white/50

                      truncate
                    "
                >
                  {actor.character}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
