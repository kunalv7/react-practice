// import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';

function App() {
  return (
   <>
    <div>
        <Navbar title="TextUtils" title2="About us"/>
    </div>
    <div className="container">
      <TextForm heading="Enter yout text here to analyze below"/>

    </div>
   </>
  );
}

export default App;
