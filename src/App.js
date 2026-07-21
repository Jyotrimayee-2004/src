
import { useState } from 'react';
import './App.css';
//  import Greeting from './componets/Greeting';
//  import UserCard from './componets/UserCard';
//  import Button from './componets/Button';
//  import MessageBox from './componets/MessageBox';
// import About from './screens/About';
// import Title from './componets/Title';
// import Register from './screens/Register';
// import UserList from './screens/UserList';
// import Counter from './react-hooks/useState/Counter';
// import Toggle from './react-hooks/useState/Toggle';
// import HidePassword from './react-hooks/useState/HidePassword';
// import Todo from './react-hooks/useState/Todo';
import Complex from './react-hooks/useState/Complex';
import Upperlower from './react-hooks/useState/Upperlower';
import Inputfield from './react-hooks/useState/Inputfield';
function App() {
  return (
// <div>
//       <About/>
//       <Title/>
//       <Register/>
//       <UserList/>
//         {/* {<Greeting name = "Hello, Rakhi !"
//         <UserCard name = "name : Jyotrimayee"
//         age = "age : 21"
//         city = "city : Kendrapara"/>
//       <Button label = "Click Me"/>   
//         <MessageBox message = "App -> MessageBox"/>  */}
//      </div>
        // <div>
        //      <Counter/>
        // </div>
        // <div>
        //   <Toggle/>
        // </div>
        <div>
          {/* <Counter/>
          <Toggle/>
          <HidePassword/> */}
          {/* <Todo/> */}

          <Complex/>
          <Upperlower/>
          <Inputfield/>
        </div>

        );
 }
export default App;