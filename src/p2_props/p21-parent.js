import P22Child from "./p22-child";

export default function P21Parent(){

    const name1 = "Jino"
    
    return (
        <>
            <h1>Parent Component</h1>
            <hr/>
            <P22Child name="Mahesh" />
            <P22Child name={name1} />
        </>
    )
}