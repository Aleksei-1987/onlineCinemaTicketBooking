import s from "./MovieInfo.module.css";
import type { MovieInfoPropsType } from "./MovieInfoPropsType.d.ts";

const MovieInfo = ({
  movieTitle,
  movieSynopsis,
  movieDataDuration,
  movieDataOrigin,
  posterSrc,
}: MovieInfoPropsType) => {
  return (
    <div className={s.movieInfo}>
      <div className={s.moviePoster}>
        <img
          className={s.moviePosterImage}
          alt={`${movieTitle} постер`}
          src={posterSrc}
        />
      </div>
      <div className={s.movieDescription}>
        <h2 className={s.movieTitle}>{movieTitle}</h2>
        <p className={s.movieSynopsis}>{movieSynopsis}</p>
        <p className={s.movieData}>
          <span className={s.movieDataDuration}>{movieDataDuration}</span>
          <span className={s.movieDataOrigin}>{movieDataOrigin}</span>
        </p>
      </div>
    </div>
  );
};

export default MovieInfo;
