import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { applyToGroup } from '../redux/slices/groupsSlice';

function LfgList() {
  const dispatch = useDispatch();
  
  // Достаем массив рейдов и массив наших заявок из Redux
  const groups = useSelector((state) => state.groups.items);
  const myApplications = useSelector((state) => state.groups.myApplications);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVersion, setSelectedVersion] = useState('All');

  const filteredGroups = groups.filter((group) => {
    const matchesVersion = selectedVersion === 'All' || group.gameVersion === selectedVersion;
    const matchesSearch = 
      group.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesVersion && matchesSearch;
  });

  return (
    <div className="lfg-container">
      <h1 className="page-title">📜 Доска объявлений LFG</h1>

      {/* Блок фильтров и поиска */}
      <div className="filter-bar">
        <input 
          type="text" 
          placeholder="Поиск по названию подземелья или тексту..." 
          className="wow-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="filter-buttons">
          <button 
            className={`wow-btn ${selectedVersion === 'All' ? 'active' : ''}`}
            onClick={() => setSelectedVersion('All')}
          >Все версии</button>
          <button 
            className={`wow-btn ${selectedVersion === 'WotLK Classic' ? 'active' : ''}`}
            onClick={() => setSelectedVersion('WotLK Classic')}
          >WotLK Classic</button>
          <button 
            className={`wow-btn ${selectedVersion === 'TBC Classic' ? 'active' : ''}`}
            onClick={() => setSelectedVersion('TBC Classic')}
          >TBC Classic</button>
          <button 
            className={`wow-btn ${selectedVersion === 'Vanilla' ? 'active' : ''}`}
            onClick={() => setSelectedVersion('Vanilla')}
          >Vanilla</button>
        </div>
      </div>

      {/* Список карточек */}
      <div className="groups-list">
        {filteredGroups.length === 0 ? (
          <div className="group-card" style={{ textAlign: 'center', padding: '30px', color: '#aaa' }}>
            В таверне тихо... По вашему запросу отрядов не найдено. ⚔️
          </div>
        ) : (
          filteredGroups.map((group) => {
            // Проверки состояния для конкретной карточки
            const hasApplied = myApplications.includes(group.id);
            const isFull = group.requiredSlots === 0;

            return (
              <div key={group.id} className="group-card">
                <div className="card-header">
                  <h3>{group.title}</h3>
                  <span className="badge">{group.gameVersion}</span>
                </div>
                
                <p className="leader">👑 Лидер: <strong>{group.leader}</strong></p>
                <p className="desc">{group.description}</p>
                
                <div className="voice-info">
                  🔊 <span>{group.voice}</span>
                </div>

                <div className="card-footer">
                  {/* Меняем текст, если группа полностью набрана */}
                  <span className="slots">
                    {isFull ? (
                      <strong style={{ color: '#ff4444' }}>Группа набрана ⚔️</strong>
                    ) : (
                      `Свободных мест: ${group.requiredSlots}`
                    )}
                  </span>
                  
                  {/* Умная кнопка в зависимости от статуса заявки */}
                  {hasApplied ? (
                    <button className="wow-btn" style={{ borderColor: '#00ff88', color: '#00ff88', cursor: 'default' }} disabled>
                      ⏳ В очереди...
                    </button>
                  ) : (
                    <button 
                      className="wow-btn-action" 
                      disabled={isFull}
                      style={isFull ? { backgroundColor: '#444', color: '#888', cursor: 'not-allowed' } : {}}
                      onClick={() => dispatch(applyToGroup(group.id))}
                    >
                      Подать заявку
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default LfgList;