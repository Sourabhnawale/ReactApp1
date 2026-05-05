export default function P3Html() {
    return (
        <div className="bg-danger">
            <label htmlFor="uname">Username</label>
            <input type="text" id="uname" readOnly={false} />

            <p style={{backgroundColor:'yellow', color:'red'}}>
                Current Time is {new Date().toLocaleDateString()}
            </p>
        </div>
    );
}