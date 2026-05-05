// function Conditional1(){
// }

import Footer from "./Footer";
import Header from "./Header";
import {DotnetCourse, JavaCourse} from "./Courses"

const Conditional2 = () => {

    var isJava = true;

    return (
        <>
            <Header />

            { isJava ? <JavaCourse/> : <DotnetCourse/> }

            <Footer />
        </>
    )
}

export default Conditional2;