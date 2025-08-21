import  { Component } from 'react'
interface PropsType {
    info?: string
}
interface User{
    id: number,
    name: string,
    age: number
}
interface StateType {
    users: User[]
}
export default class Exercises03 extends Component<PropsType, StateType> {
    constructor(props: PropsType) {
        super(props)
        this.state = {
            users: [
                {id: 1, name: 'John', age: 20},
                {id: 2, name: 'Mary', age: 23},
                {id: 3, name: 'Jane', age: 22},

            ]
        }
    }
  render() {
    return (
      <>
      <table>
        <thead>
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Age</th>
            </tr>
        </thead>
        <tbody>
            {this.state.users.map((user) => (
                <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.age}</td>
                </tr>
            ))}
        </tbody>
      </table>
      </>
    )
  }
}
