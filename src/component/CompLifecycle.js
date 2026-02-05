import React, { Component } from 'react'

class CompLifecycle extends Component {
    constructor(props) {
        super(props)
    
        this.state = {
             color:"Red"
        }
    }
    // static getDerivedStateFromProps(props){
    //     return{
    //         color:props.newColor
    //     }
    // }
    // componentDidMount(){
    //     setTimeout(()=>{
    //         this.setState((prevState)=>({color:"Yellow"}));
    //     },2000)
    // }
    shouldComponentUpdate(){
        return true;
    }
    getSnapshotBeforeUpdate(prevProps,prevState){
        document.getElementById("beforeupdate").innerHTML=`My Favourite color Before was: ${prevState.color}`;
    }
    componentDidUpdate(){
        document.getElementById("afterupdate").innerHTML=`My Favourite color After Update is: ${this.state.color}`;
    }
    changeColor=()=>{
        this.setState((prevState)=>({color:"Blue"}))
    }

    render() {
        return (
            <div>
                <h2>This is class LifeCycle Component </h2>
              <p>Color is: {this.state.color}</p>
              <div id='beforeupdate'></div>
              <div id='afterupdate'></div>
              <button type='button' onClick={()=>this.changeColor()}>change Color</button>
            </div>
        )
    }
}

export default CompLifecycle
