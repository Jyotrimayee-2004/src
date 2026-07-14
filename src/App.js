
import './App.css';
import Greeting from './componets/Greeting';
import UserCard from './componets/UserCard';
import Button from './componets/Button';
import MessageBox from './componets/MessageBox';
function App() {
  return (
    <div >
        <Greeting name = "Hello, Rakhi !"/>
        <UserCard name = "name : Jyotrimayee"
        age = "age : 21"
        city = "city : Kendrapara"/>
        <Button label = "Click Me"/>
        <MessageBox message = "App -> MessageBox"/>
     </div>
);
}
export default App;