import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import Login from './pages/Login-Register/Login';
import Navbar from './components/Navbar/Navbar';
import Registration from './pages/Login-Register/Registration';
import Profile from './pages/Profile/Profile';
import Events from './pages/Events/Events'
import EventDetails from './pages/EventDetails/EventDetails';
import EventEntry from './pages/EventEntry/EventEntry';

/*

function App() {
  return (
    <div>
      <Navbar/>
      <h1>Hello world</h1>
    </div>
  )
}

export default App
*/

function App() {
  return (
    <BrowserRouter>
      {/* A Navbar a Routes-on kívül van, így minden oldalon látszani fog! */}
      <Navbar />

      <main className="mainContent">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/events/:id/entry" element={<EventEntry />} />

        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App;