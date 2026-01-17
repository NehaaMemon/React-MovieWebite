import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./pages/Home"

import AppLayOut from "./component/layout/AppLayOut"
import { Error } from "./pages/Error"
import { getData } from "./pages/GetData"
import MoviesDetails from "./pages/MoviesDetails"
import { getMoviesDetails } from "./pages/UI/getMoviesDetails"
import Contact, { contactData } from "./pages/Contact"


const App =()  =>{
 const router = createBrowserRouter([
     {
        path : '/',
        element : <AppLayOut/>,
        errorElement: <Error/>,
        children : [
             {
        index : true,
        element : <Home/>,
        loader : getData
    },
      {
        path : '/moviesDetails/:moviesID',
        element : <MoviesDetails/>,
        loader : getMoviesDetails
    },
      {
        path : '/contact',
        element : <Contact/>,
        action : contactData
    }
    //   {
    //     path : '/about',
    //     element : <About/>,
    // },


        ]
    },

 ])

// yeh purana wala hai
// const router = createBrowserRouter(
//   createRoutesFromElements(

//     <Route>
//     <Route path="/" element={<Home/>}/>
//     <Route path="/movies" element={<Movie/>}/>
//     <Route path="/about" element={<About/>}/>
//     <Route path="/contact" element={<Contact/>}/>

//     </Route>


//   )
// );


  return (
    <>
<RouterProvider router={router}/>
    </>
  )
}

export default App
