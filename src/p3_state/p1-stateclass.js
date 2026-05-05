import React, {Component} from "react";

class P1StateClass extends Component {

    constructor(props){
        super(props)
        this.state = { count : 0 }
    }

    increment = () => {
        this.setState( { count : this.state.count + 1} )
    }

    decrement = () => {
        this.setState( { count : this.state.count - 1} )
    }

    render() {
        return(
            <>
                <h1>State Management in Class </h1>
                <h3>Count : {this.state.count} </h3>
                <button className="btn btn-success" onClick={this.increment}>Increment</button>
                <button className="btn btn-danger" onClick={this.decrement}>Decrement</button>
            </>
        );
    }
}
export default P1StateClass