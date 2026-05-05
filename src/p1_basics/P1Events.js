
export default function P1Events() {

    const greet = () => {
        alert("Welcome to React Events");
    }

    const greet2 = (name) => {
        alert("Welcome "+name+" to React Events");
    }


    return (
        <>
            <h2>Events Demo</h2>
            <hr />
            <button onClick={greet}>Greet</button>
            <br />
            <button onClick={()=>greet2('Yash') }>Greet with Name</button>
        </>
    )
}