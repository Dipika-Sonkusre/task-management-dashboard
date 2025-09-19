import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Dashboard from './components/Dashboard';
import TaskManagement from './components/TaskManagement';
import AddOrEditTask from './commoncomponents/AddOrEditTask';
import Navbar from './components/Navbar';

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/tasks' element={<TaskManagement />} />
          <Route path='/addEdit' element={<AddOrEditTask />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
