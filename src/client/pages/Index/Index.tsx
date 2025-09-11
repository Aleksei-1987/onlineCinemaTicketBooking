import "./Index.module.css";
import PageHeader from "../../../components/pageHeader/PageHeader";
import Nav from "../../components/nav/Nav";
import Movie from "../../components/movie/MovieList";

const Index = () => {
  return (
    <>
      <PageHeader showButton={true} />
      <Nav />
      <main>
        <Movie />
      </main>
    </>
  );
};

export default Index;
