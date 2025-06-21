import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import FileSystem from './pages/FileSystem';
import Features from './pages/Features';
import AutoSearch from './pages/AutoSearch';
import TicTacToe from './pages/TicTacToe';
import Todo from './pages/Todo';
import Counter from './pages/Counter';
import Hooks from './pages/Hooks';
import GlobalContextProvider from './contexts/GlobalContextProvider';
import InfinteScroll from './pages/InfinteScroll';
import Playground from './pages/Playground';
import DynamicForm from './pages/DynamicForm';
import ToastContexProvider from './contexts/ToastContexProvider';
import PasswordChecker from './pages/PasswordChecker';
import Wordle from './pages/Wordle';
import OtpUi from './pages/OtpUi';
import Chips from './pages/Chips';
import CounterRedux from './pages/CounterRedux';
import TabForm from './pages/TabForm';

function App() {
  return (
    <GlobalContextProvider>
      <ToastContexProvider>
      <div className="App">
        <h1>Hi Pritam  👋</h1> <h1>Machine React Coding</h1>

        <BrowserRouter>
          <Routes>
            <Route exact path='/' element={<Features />}></Route>
            <Route exact path='/file-system' element={<FileSystem />}></Route>
            <Route exact path='/auto-search' element={<AutoSearch />}></Route>
            <Route exact path='/tictacktoe' element={<TicTacToe />}></Route>
            <Route exact path='/todo' element={<Todo />}></Route>
            <Route exact path='/counter' element={<Counter />}></Route>
            <Route exact path='/hooks' element={<Hooks />}></Route>
            <Route exact path='/infinite-scroll' element={<InfinteScroll />}></Route>
            <Route exact path='/playground' element={<Playground />}></Route>
            <Route exact path='/dynamic-form' element={<DynamicForm />}></Route>
            <Route exact path='/password-checker' element={<PasswordChecker />}></Route>
            <Route exact path='/wordle' element={<Wordle />}></Route>
            <Route exact path='/otpui' element={<OtpUi />}></Route>
            <Route exact path='/chip' element={<Chips />}></Route>
            <Route exact path='/redux-counter' element={<CounterRedux />}></Route>
            <Route exact path='/tab-form' element={<TabForm />}></Route>
          </Routes>
        </BrowserRouter>
      </div>
      </ToastContexProvider>
    </GlobalContextProvider>
  );
}

export default App;
