import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import AppRouteElement from './pages/AppRouteElement';
import Student from './pages/Student';
import OnePokemon from './pages/OnePokemon';
import Login from './pages/Login';
import Register from './pages/Register';
import IsLogin from './pages/IsLogin';
import { useState } from 'react';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Bob' },
    { id: 2, name: 'Paul' },
    { id: 3, name: 'Alice' },
  ]);

  const [isLogin, setIsLogin] = useState(false);

  return (
    <Router>
      <Routes>
        <Route path='/' element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/app' element={<IsLogin isLogin={isLogin} />}>
            <Route path={'/app/about-us'} element={<AboutUs students={students} />} />
            <Route path={'/app/students/:id'} element={<Student students={students} />} />
            <Route path={'/app/pokemon/:name/abilities/:ability'} element={<OnePokemon />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

