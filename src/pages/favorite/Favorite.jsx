import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { W500_URL, NO_IMG } from "../../constants/imgBaseUrl";
import PageTitle from "../../components/PageTitle";

export default function Favorite() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorites(data);
  }, []);

  return (
    <main
      className="
        min-h-screen
        bg-black
        text-white
        px-5
        lg:px-20
        xl:px-[200px]
        py-30
      "
    >
      <PageTitle title={"FAVORITE"} />
      <h1
        className="
          text-2xl
          lg:text-4xl
          font-bold
          mb-6
        "
      >
        Favorite
      </h1>

      {favorites.length === 0 ? (
        <div
          className="
            h-[300px]
            rounded-xl
            bg-zinc-900
            flex
            items-center
            justify-center
            text-white/50
            "
        >
          저장한 영화가 없습니다 🍿
        </div>
      ) : (
        <div
          className="
            grid
            grid-cols-2
            sm:grid-cols-3
            lg:grid-cols-5
            gap-6
          "
        >
          {favorites.map((movie) => (
            <Link key={movie.id} to={`/movie/${movie.id}`}>
              <img
                src={
                  movie.poster_path ? `${W500_URL}${movie.poster_path}` : NO_IMG
                }
                alt={movie.title}
                className="
                  w-full
                  aspect-[2/3]
                  object-cover
                  rounded-xl
                "
              />

              <h2
                className="
                  mt-3
                  font-semibold
                  line-clamp-2
                "
              >
                {movie.title}
              </h2>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
