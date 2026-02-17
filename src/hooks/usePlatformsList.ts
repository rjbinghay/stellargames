import useData from "./useData";

export interface Platform {
  id: number;
  name: string;
  slug: string;
}

const usePlatformList = () => useData<Platform>("/platforms/lists/parents");

// const useGenres = () => {
//   const [genres, setGenres] = useState<Genre[]>([]);
//   const [error, setError] = useState("");
//   const [isLoading, setisLoading] = useState(false);

//   useEffect(() => {
//     setisLoading(true);
//     const controller = new AbortController();
//     apiClient
//       .get<FetchGenresResponse>("/genres", {
//         signal: controller.signal,
//       })
//       .then((response) => {
//         setGenres(response.data.results);
//         setError("");
//         setisLoading(false);
//       })
//       .catch((err) => {
//         if (err instanceof CanceledError) return;
//         setError(err.message);
//       });

//     return () => controller.abort();
//   }, []);

//   return { genres, error, isLoading };
// };

export default usePlatformList;
