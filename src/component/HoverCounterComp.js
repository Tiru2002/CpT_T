import React, { Component } from 'react';
import HOCComp from './HOCComp';

class HoverCounterComp extends Component {
    //  constructor(props) {
    //     super(props)
    
    //     this.state = {
    //          count:0
    //     }
    // }
    
    // updateState=()=>{
    //    this.setState((prevState)=>({count:prevState.count+1})); 
    // }

    render() {
        return (
            <div>
                 <h2>This is Hover Counter Component</h2>
                {/* <p>Counter : <strong>{this.state.count}</strong></p>
                <h2 onMouseOver={()=>this.updateState()}>Hover Mouse on me to increment Counter</h2> */}
                <p>Counter : <strong>{this.props.count}</strong></p>
                <h2 onMouseOver={()=>this.props.updateState()}>Hover Mouse on me to increment Counter</h2>
            </div>
        )
    }
}

// export default HoverCounterComp
export default HOCComp(HoverCounterComp) 
