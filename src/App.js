import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import FileSystem from './pages/FileSystem';
import Features from './pages/Features';
import AutoSearch from './pages/AutoSearch';
import TicTacToe from './pages/TicTacToe';
import Todo from './pages/Todo';
import Counter from './pages/Counter';

function App() {
  return (
    <div className="App">
      <h1>Machine React Coding</h1>
      
      <BrowserRouter>
        <Routes>
          <Route exact path='/' element={<Features />}></Route>
          <Route exact path='/file-system' element={<FileSystem />}></Route>
          <Route exact path='/auto-search' element={<AutoSearch />}></Route>
          <Route exact path='/tictacktoe' element={<TicTacToe />}></Route>
          <Route exact path='/todo' element={<Todo />}></Route>
          <Route exact path='/counter' element={<Counter />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
