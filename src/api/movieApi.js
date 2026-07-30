const baseUrl = "https://api.themoviedb.org/3/";

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NzYzYWVlZjc2MTQxMDFmYTNiMGE2OTExNTdmMWM3NSIsIm5iZiI6MTc4NDAwMDEyNS40MzcsInN1YiI6IjZhNTVhZTdkM2Y0NzhjOGEyZWUxMTZhZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.8UfpfBgcP_2gllvk6mZ6wws81BkCwFioQGHEpTnQIoQ`,
  },
};

const fetchMovie = async (endpoint) => {
  const url = new URL(baseUrl + endpoint);
  url.searchParams.set("language", "ko-kr");
  url.searchParams.set("region", "KR");

  const response = await fetch(url, options);

  return response.json();
};

//영화 리스트 요청
export const getNowPlaying = () => fetchMovie("movie/now_playing");
export const getPopular = () => fetchMovie("movie/popular");
export const getTopRated = () => fetchMovie("movie/top_rated");
export const getUpcoming = () => fetchMovie("movie/upcoming");

//영화 상세 요청
export const getDetail = (movie_id) => fetchMovie(`movie/${movie_id}`);

// // 영화 검색
export const getSearch = (keyword) =>
  fetchMovie(`search/movie?query=${keyword}`);

// 영화 예고편
export const getMovieVideos = (movie_id) =>
  fetchMovie(`movie/${movie_id}/videos`);

// 랜덤영화
export const getRandomMovies = () => fetchMovie("movie/popular");

// 장르
export const getGenres = () => fetchMovie("genre/movie/list");

// 장르별 영화추천
export const getMoviesByGenre = (genre_id) =>
  fetchMovie(`discover/movie?with_genres=${genre_id}`);

// 오늘 인기 영화
export const getTrendingMovies = () => fetchMovie("trending/movie/day");

// 출연진 감독정보
export const getMovieCredits = (movie_id) =>
  fetchMovie(`movie/${movie_id}/credits`);

// 비슷한 영화 추천
export const getSimilarMovies = (movie_id) =>
  fetchMovie(`movie/${movie_id}/similar`);
