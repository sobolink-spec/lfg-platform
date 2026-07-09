import { BrowserRouter, Routes, Route } from 'react-router-dom';
// --- ПОДКЛЮЧАЕМ REDUX ---
import { Provider } from 'react-redux';
import { store } from './redux/store';
// -----------------------------------

import Header from './components/Header';
import Home from './pages/Home';
import LfgList from './pages/LfgList';
import CreateGroup from './pages/CreateGroup';
import MyGroups from './pages/MyGroups';
import Profile from './pages/Profile';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <div>
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/lfg" element={<LfgList />} />
              <Route path="/create" element={<CreateGroup />} />
              <Route path="/my-groups" element={<MyGroups />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </Provider>
  );
}

export default App;