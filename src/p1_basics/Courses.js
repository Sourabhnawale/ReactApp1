import PhpLogo from '../assets/php.jpg'

export function JavaCourse() {
    return (
        <div className="course">
            <img 
            src="https://th.bing.com/th/id/OIP.wyY7fa7FHVIsdcoGwdybXQHaHa?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="Java logo"
            width={150}
            />
            <h1>Java course</h1>
            <p>Course Duration : 3 Months</p>
        </div>
    )
}

export function DotnetCourse() {
    return (
        <>
            <img 
            src="/images/dotnet.jpg"
            alt="Dotnet logo"
            width={150}
            />
            <h1>Dotnet course</h1>
            <p>Course Duration : 4 Months</p>
        </>
    )
}


export function PHPCourse() {
    return (
        <>
            <img 
            src={PhpLogo}
            alt="Php logo"
            width={150}
            />
            <h1>PHP course</h1>
            <p>Course Duration : 2 Months</p>
        </>
    )
}