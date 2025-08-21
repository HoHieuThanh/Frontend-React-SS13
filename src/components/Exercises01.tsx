import { Component } from 'react'
interface PropsType {
    info?: string
}
interface StateType {
    name: string
}
export default class Exercises01 extends Component<PropsType,StateType> {
    constructor(props: PropsType) {
        super(props)
        this.state = {
            name: 'Hồ Hiểu Thanh'
        }
    }

  render() {
    return (
      <div>Họ và tên: {this.state.name}</div>
    )
  }
}
