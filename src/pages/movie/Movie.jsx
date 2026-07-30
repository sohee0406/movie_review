import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Actor from "./components/Actor";
import MainInfo from "./components/MainInfo";
import Similar from "./components/Similar";

import {
  getDetail,
  getMovieCredits,
  getSimilarMovies,
  getMovieVideos,
} from "../../api/movieApi";

export default function Movie() {
  const { id } = useParams();

  const [movie, setMovie] = useState();
  const [credits, setCredits] = useState();
  const [similarMovies, setSimilarMovies] = useState([]);
  const [trailerKey, setTrailerKey] = useState();

  const [isFavorite, setIsFavorite] = useState();
  const [showTrailer, setShowTrailer] = useState();

  const handleFavorite = () => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];

    const exists = saved.some((item) => item.id === movie.id);

    let updated;

    if (exists) {
      updated = saved.filter((item) => item.id !== movie.id);
      setIsFavorite(false);
    } else {
      updated = [
        ...saved,
        {
          id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path,
        },
      ];

      setIsFavorite(true);
    }

    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  useEffect(() => {
    const fetchData = async () => {
      const movieData = await getDetail(id);
      const creditData = await getMovieCredits(id);
      const similarData = await getSimilarMovies(id);
      const videoData = await getMovieVideos(id);

      setMovie(movieData);
      setCredits(creditData);
      setSimilarMovies(similarData.results);

      const trailer = videoData.results.find(
        (video) => video.type === "Trailer" && video.site === "YouTube",
      );

      setTrailerKey(trailer?.key);
    };

    fetchData();
  }, [id]);

  useEffect(() => {
    if (!movie) return;

    const saved = JSON.parse(localStorage.getItem("favorites")) || [];

    const exists = saved.some((item) => item.id === movie.id);

    setIsFavorite(exists);
  }, [movie]);

  if (!movie) {
    return <div className="text-white">Loading...</div>;
  }

  return (
    <div>
      <MainInfo
        movie={movie}
        handleFavorite={handleFavorite}
        isFavorite={isFavorite}
        trailerKey={trailerKey}
        showTrailer={showTrailer}
        setShowTrailer={setShowTrailer}
      />

      <Actor credits={credits} />

      <Similar similarMovies={similarMovies} />
    </div>
  );
}
