import { useState } from "react";
import { getSearch } from "../../api/movieApi";
import { Search as SearchIcon } from "lucide-react";
import { useScrollTop } from "../../lib/useScrollTop";
import { Link } from "react-router-dom";
import { NO_IMG, W500_URL } from "../../constants/imgBaseUrl";
import PageTitle from "../../components/PageTitle";

export default function Search() {
  const [keyword, setKeyword] = useState("");
  const [data, setData] = useState([]);

  useScrollTop();

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!keyword.trim()) return;

    const searchData = await getSearch(keyword);

    setData(searchData.results);
  };

  return (
    <main
      className="
        min-h-screen
        bg-black
        text-white
        pt-32
        px-5
        pb-30
        sm:px-10
        lg:px-20
        xl:px-[200px]
      "
    >
      <PageTitle title={"Search"} />
      {/* 검색창 */}

      <form onSubmit={onSubmit}>
        <div
          className="
            relative
            max-w-2xl
          "
        >
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            type="text"
            placeholder="찾고 싶은 영화를 검색하세요"
            className="
              w-full
              h-14
              px-6
              pr-14
              rounded-2xl
              bg-zinc-900
              border
              border-white/20
              text-white
              placeholder:text-white/40
              outline-none
              transition

              focus:border-[#FF2F6E]
              focus:ring-2
              focus:ring-[#FF2F6E]/30
            "
          />

          <button
            type="submit"
            className="
              absolute
              right-4
              top-1/2
              -translate-y-1/2
              text-white/50
              hover:text-[#FF2F6E]
              transition
            "
          >
            <SearchIcon size={25} />
          </button>
        </div>
      </form>

      {/* 결과 */}

      {data.length > 0 ? (
        <section
          className="
            mt-12
          "
        >
          <h2
            className="
              text-2xl
              font-bold
              mb-8
            "
          >
            🔎 검색 결과
          </h2>

          <div
            className="
              grid
              grid-cols-2
              sm:grid-cols-3
              lg:grid-cols-4
              xl:grid-cols-5
              gap-6
            "
          >
            {data.map((movie) => (
              <Link key={movie.id} to={`/movie/${movie.id}`} className="group">
                <div
                  className="
                    overflow-hidden
                    rounded-xl
                    aspect-[2/3]
                    bg-zinc-900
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
                      h-full
                      object-cover
                      group-hover:scale-105
                      transition
                      duration-300
                    "
                  />
                </div>

                <h3
                  className="
                    mt-3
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
                    text-white/50
                  "
                >
                  <span className="text-yellow-200">⭐</span>{" "}
                  {movie.vote_average?.toFixed(1)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : (
        <div
          className="
            mt-20
            h-[250px]
            rounded-2xl
            bg-zinc-900
            flex
            items-center
            justify-center
            text-white/40
          "
        >
          검색 결과가 없습니다.
        </div>
      )}
    </main>
  );
}
