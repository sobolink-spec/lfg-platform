import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="form-container" style={{ textAlign: 'center', marginTop: '60px' }}>
      <h1 className="page-title" style={{ fontSize: '36px' }}>⚔️ Добро пожаловать в Таверну, Герой! ⚔️</h1>
      <p className="form-subtitle" style={{ fontSize: '18px', margin: '20px 0 30px' }}>
        За окном бушует Буря, а здесь, у костра, собираются лучшие воины Азерота для штурма подземелий.
      </p>

      {/* Красивый блок с фейк-статистикой для солидности */}
      <div className="filter-bar" style={{ justifyContent: 'space-around', margin: '30px 0' }}>
        <div>
          <h3 style={{ color: '#ff8000' }}>1,240</h3>
          <p style={{ color: '#aaa', fontSize: '14px' }}>Игроков онлайн</p>
        </div>
        <div style={{ borderLeft: '1px solid #4a3c31', height: '40px' }}></div>
        <div>
          <h3 style={{ color: '#00ff88' }}>42</h3>
          <p style={{ color: '#aaa', fontSize: '14px' }}>Группы собираются</p>
        </div>
        <div style={{ borderLeft: '1px solid #4a3c31', height: '40px' }}></div>
        <div>
          <h3 style={{ color: '#aad372' }}>ts3.lfg.zone</h3>
          <p style={{ color: '#aaa', fontSize: '14px' }}>Главный TeamSpeak</p>
        </div>
      </div>

      {/* Быстрые кнопки навигации в стиле Blizzard */}
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '30px' }}>
        <Link to="/lfg">
          <button className="wow-btn-submit">Найти группу (LFG)</button>
        </Link>
        <Link to="/create">
          <button className="wow-btn" style={{ padding: '11px 20px' }}>Созвать свой рейд</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;