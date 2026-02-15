import useGenres, { Genre } from "../hooks/useGenres";

const GenreList = () => {
  const { genres } = useGenres();

  return (
    <ul>
      {genres.map((genres) => (
        <li>{genres.name}</li>
      ))}
    </ul>
  );
};

export default GenreList;
