import { useEffect, useState } from "react";
import Navbar from "../../component/Navbar/Navbar";
import Card from "../../component/card/Card";
import Loading from "../../component/loading/Loading";
import axios from './../../../node_modules/axios/lib/axios';

function Home({ toggleTheme }) {
  const [movies, setMovies] = useState(null);

  async function getMovieData() {
 let {data}=  await axios.get("https://api.themoviedb.org/3/trending/movie/day?api_key=b09c57ff597dbd115dc5a257f2b86b60")
    setMovies(data.results);
  }
  useEffect(()=>{
    getMovieData();
  },[])

  return (
    <div className="bg-gray-200 min-h-screen dark:bg-gray-900 text-black dark:text-white">
      <Navbar toggleTheme={toggleTheme} />
      {movies == null ? (
        <Loading />
      ) : (
        <div className="container grid lg:grid-cols-5 md:grid-cols-3 gap-4 my-6">
         {movies.map((movie)=> <Card key={movie.id} movie={movie} />) }


        </div>
      )}
    </div>
  );
}

export default Home;
