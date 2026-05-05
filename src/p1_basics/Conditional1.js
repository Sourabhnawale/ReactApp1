// function Conditional1(){
// }

import Footer from "./Footer";
import Header from "./Header";
import {JavaCourse} from "./Courses"

const Conditional1 = () => {

    var isAdmin = true;

    return (
        <>
            <Header />

            { isAdmin && <JavaCourse/> }

            <Footer />
        </>
    )
}

export default Conditional1;