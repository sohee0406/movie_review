import { useEffect, useState } from "react";
import { getPopular } from "../../../api/movieApi";
import { ORIGINAL_URL } from "../../../constants/imgBaseUrl";

export default function HeroSection() {
  const [movie, setMovie] = useState();

  useEffect(() => {
    const fetchData = async () => {
      const data = await getPopular();
      setMovie(data.results[0]);
    };

    fetchData();
  }, []);

  if (!movie) return null;

  return (
    <section
      style={{
        background: `linear-gradient(rgba(0,0,0,.4), rgba(0,0,0,.8)),
        url(${ORIGINAL_URL}${movie.backdrop_path}) center / cover no-repeat`,
      }}
      className="h-screen"
    >
      <h1 className=" text-3xl font-bold text-white">{movie.title}</h1>
    </section>
  );
}
