import React from 'react';

function P4PersonList() {

    const people = [
        { id: 1, name: 'Alice', age: 25 },
        { id: 2, name: 'Bob', age: 30 },
        { id: 3, name: 'Charlie', age: 35 }
    ];

    return (
        <div>

            <style>
                {`  
                tr, th, td{ border:1px solid black}
                table { margin:auto; width:350px}  
                `}
            </style>

            <h1>People</h1>
            <table>
                <thead>
                    <th>S.No</th><th>Name</th><th>Age</th>
                </thead>
                <tbody>
                    {people.map((person) => (
                        <tr>
                            <td>{person.id}</td>
                            <td>{person.name} </td>
                            <td>{person.age} </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default P4PersonList;
