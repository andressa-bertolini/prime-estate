
import { Outlet } from "react-router-dom";
import Navigation from "@/layouts/Navigation/Navigation";
import Footer from "@/layouts/Footer/Footer";

const MainLayout = () => {
    return(
        <>
            <Navigation />
            <main>
                <Outlet />
            </main>
            <Footer />
        </>
    )
}

export default MainLayout;