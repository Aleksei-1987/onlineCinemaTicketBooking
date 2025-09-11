import MovieInfo from "./MovieInfo/MovieInfo";
import SeanceSchedule from "./SeanceSchedule/SeansSchedule";
import s from "./MovieList.module.css";
import Poster1 from "../../../public/poster1.jpg";
import Poster2 from "../../../public/poster2.jpg";

const Movies = [
  {
    id: 1,
    movieTitle: "Звёздные войны XXIII: Атака клонированных клонов",
    movieSynopsis:
      "Две сотни лет назад малороссийские хутора разоряла шайка нехристей-ляхов во главе с могущественным колдуном.",
    movieDataDuration: "130 минут",
    movieDataOrigin: "США",
    posterSrc: Poster1,
  },
  {id: 2,
    movieTitle: "Альфа",
    movieSynopsis:
      "20 тысяч лет назад Земля была холодным и неуютным местом, в котором смерть подстерегала человека на каждом шагу.",
    movieDataDuration: "96 минут",
    movieDataOrigin: "Франция",
    posterSrc: Poster2, },
  {id: 3,
    movieTitle: "Хищник",
    movieSynopsis:
      "Самые опасные хищники Вселенной, прибыв из глубин космоса, высаживаются на улицах маленького городка, чтобы начать свою кровавую охоту. Генетически модернизировав себя с помощью ДНК других видов, охотники стали ещё сильнее, умнее и беспощаднее.",
    movieDataDuration: "101 минута",
    movieDataOrigin: "Канада, США",
    posterSrc: Poster2 ,},
];

const MovieList = () => {
  return (
    <> 
      {Movies.map((movie) => (
        <section key={movie.id} className={s.movie}> 
          <MovieInfo {...movie} />
          <SeanceSchedule />
        </section>
      ))}
    </>
  );
};

export default MovieList;
