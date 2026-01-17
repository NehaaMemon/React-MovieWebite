import { Outlet, useNavigation } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import { Loader } from "./Loader";

const AppLayOut = () =>{
    const navigation = useNavigation();
    console.log(navigation);

    if(navigation ===  'loading') return <Loader/>;

    return (
        <>
            <Header />
        <Outlet />
            <Footer />
        </>
    )
}
export default AppLayOut;
