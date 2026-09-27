import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import FileSystem from './features/file-system/FileSystem';
import Features from './features/home/Features';
import AutoSearch from './features/auto-search/AutoSearch';
import TicTacToe from './features/tictactoe/TicTacToe';
import Todo from './features/todo/Todo';
import Counter from './features/counter/Counter';
import Hooks from './features/hooks/Hooks';
import GlobalContextProvider from './features/infinite-scroll/GlobalContextProvider';
import InfinteScroll from './features/infinite-scroll/InfinteScroll';
import Playground from './features/infinite-scroll/Playground';
import DynamicForm from './features/dynamic-form/DynamicForm';
import ToastContexProvider from './features/password-checker/ToastContexProvider';
import PasswordChecker from './features/password-checker/PasswordChecker';
import Wordle from './features/wordle/Wordle';
import OtpUi from './features/otp-ui/OtpUi';
import Chips from './features/chips/Chips';
import CounterRedux from './features/counter/CounterRedux';
import TabForm from './features/tab-form/TabForm';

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
