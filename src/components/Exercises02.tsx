import { Component } from 'react'
interface PropsType{
    info?: string
}
interface StateType{
    id: number
    name: string
    dOB: string
    address: string
}
export default class Exercises02 extends Component<PropsType, StateType> {
    constructor(props: PropsType) {
        super(props)
        this.state = {
            id: 1,
            name: 'Hồ Hiểu Thanh',
            dOB: '01/01/2000',
            address: 'Hà Nội'
        }
    }
  render() {
    return (
        <>
      <h1>Thông tin cá nhân</h1>
      <p>Id: {this.state.id}</p>
      <p>Tên: {this.state.name}</p>
      <p>Ngày sinh: {this.state.dOB}</p>
      <p>Địa chỉ: {this.state.address}</p>
        </>
    )
  }
}
