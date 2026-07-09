import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux'; // ДОБАВИЛИ для динамического ника

function Header() {
  // Вытаскиваем текущие данные персонажа из Redux
  const character = useSelector((state) => state.groups.character);

  return (
    <header className="main-header">
      <div className="logo">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <h2>⚔️ Azeroth LFG</h2>
        </Link>
      </div>

      <nav className="navigation">
        <ul>
          <li><Link to="/">Таверна</Link></li>
          <li><Link to="/lfg">Поиск групп</Link></li>
          <li><Link to="/create">Собрать отряд</Link></li>
          <li><Link to="/my-groups">Мои рейды</Link></li>
        </ul>
      </nav>

      <div className="user-profile">
        <Link to="/profile" className="nav-profile-btn">
          <span>👤 {character.name}</span>
        </Link>
      </div>
    </header>
  );
}

export default Header;