
function Card({movie}) {
  const {title,overview,poster_path,vote_average,media_type} = movie; 
  return (
    <>
      <div className="card bg-white shadow-2xl rounded-xl p-4 group/card dark:bg-gray-800 dark:text-white">
        <div className="card-image mb-3 relative">
          <img
          className="rounded-xl w-[100%] mx-auto "
            src={`https://image.tmdb.org/t/p/w500${poster_path}`}
            alt="Card Image"
          />
          <div className="rating  ">
            <span className="text-white text-sm absolute top-5 right-6 bg-red-900 p-1.5 opacity-80 group-hover/card:opacity-100 transition-all duration-200">{media_type}</span>
          </div>
        </div>
        <div className="card-content space-y-2">
          <span className="bg-blue-400  p-0.5">{vote_average.toFixed(1)}</span>
          <h2 className="card-title font-bold text-md text-center">{title}</h2>
          <p className="line-clamp-4 text-center">{overview}</p>
        </div>
      </div>
    </>
  );
}

export default Card;