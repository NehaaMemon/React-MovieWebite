

export const getMoviesDetails = async({ params }) =>{
    const id = params.moviesID;
    console.log(params);
   try{
    const response = await fetch(
        `https://www.omdbapi.com/?i=${id}&apikey=${import.meta.env.VITE_API_KEY}`);
        const data = response.json();
        console.log(data);

        return(data);
   }

   catch(error){
       console.log(error);

   }
}
