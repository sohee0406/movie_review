import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { W500_URL, NO_IMG } from "../../../constants/imgBaseUrl";
import { Link } from "react-router-dom";

export default function Similar({ similarMovies }) {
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
      {/* 추천 영화 */}

      <div
        className="
          mt-20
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
          🎬 비슷한 영화 추천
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
              slidesPerView: 7,
            },
          }}
          className="
            cursor-grab
            active:cursor-grabbing
          "
        >
          {similarMovies?.map((item) => (
            <SwiperSlide key={item.id}>
              <Link to={`/movie/${item.id}`}>
                <div
                  className="
                    cursor-pointer
                    group
                  "
                >
                  <img
                    src={
                      item.poster_path
                        ? `${W500_URL}${item.poster_path}`
                        : NO_IMG
                    }
                    alt={item.title}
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

                  <p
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
                    {item.title}
                  </p>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
