
export default function P2Expression() {

    const calc = () => {
        const a = 5;
        const b = 6;

        return (
            <>
            {a} + {b} = {a+b}
            </>
        )
    }

    return (
        <>
            <h2>Expression Demo</h2>
            <hr />
            <h1>{calc()}</h1>
        </>
    )
}