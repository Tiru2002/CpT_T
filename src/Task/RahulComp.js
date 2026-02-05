import React, { Component } from 'react'

class RahulComp extends Component {
  render() {
    return (
      <div>
        <p><strong>fname: </strong>{this.props.fname}</p>
        <p><strong>lname: </strong>{this.props.lname}</p>
        <p><strong>email: </strong>{this.props.email}</p>
        <p><strong>contact: </strong>{this.props.contact}</p>
        <p><strong>city: </strong>{this.props.city}</p>
      </div>
    )
  }
}
export default RahulComp