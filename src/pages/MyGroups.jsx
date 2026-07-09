import { useState } from 'react'; 
import { useSelector, useDispatch } from 'react-redux';
import { deleteGroup } from '../redux/slices/groupsSlice';

function MyGroups() {
  const dispatch = useDispatch();

  // Вытаскиваем все рейды из Redux
  const allGroups = useSelector((state) => state.groups.items);
  
  // Достаем текущее имя персонажа из Redux 
  const character = useSelector((state) => state.groups.character);

  // Проверка совпадает ли лидер совпадает с именем из профиля
  const myGroups = allGroups.filter(group => {
    return group.leader.startsWith(character.name) || group.leader === "Kostyan (Ты)";
  });

  // Стейты для управления кастомной модалкой
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [groupToDelete, setGroupToDelete] = useState(null);

  // потверждение
  const handleDelete = (id) => {
    setGroupToDelete(id);
    setIsModalOpen(true);
  };

  // Функция окончательного подтверждения удаления
  const handleConfirmDelete = () => {
    if (groupToDelete) {
      dispatch(deleteGroup(groupToDelete));
    }
    setIsModalOpen(false);
    setGroupToDelete(null);
  };

  return (
    <div className="lfg-container">
      <h1 className="page-title">🛡️ Твои текущие сборы</h1>
      <p className="form-subtitle">Здесь отображаются отряды, в которых ты назначен лидером (РЛ).</p>

      {/* Обработка Empty State. Если отрядов нет - показываем заглушку */}
      {myGroups.length === 0 ? (
        <div className="group-card" style={{ textAlign: 'center', padding: '40px', borderStyle: 'dashed' }}>
          <p style={{ color: '#aaa', fontSize: '16px' }}>
            Ты еще не организовал ни одного сбора у костра. 
          </p>
          <p style={{ color: '#c79c6e', marginTop: '10px', fontSize: '14px' }}>
            Переходи во вкладку «Собрать отряд», чтобы созвать бойцов!
          </p>
        </div>
      ) : (
        <div className="groups-list">
          {myGroups.map((group) => (
            <div key={group.id} className="group-card" style={{ borderLeftColor: '#00ff88' }}>
              <div className="card-header">
                <h3>{group.title}</h3>
                <span className="badge">{group.gameVersion}</span>
              </div>
              
              <p className="leader">👑 Лидер: <strong>{group.leader}</strong></p>
              <p className="desc">{group.description}</p>
              
              <div className="voice-info">
                🔊 <span>{group.voice}</span>
              </div>

              <div className="card-footer" style={{ borderTop: '1px solid #4a3c31', paddingTop: '15px', marginTop: '10px' }}>
                <span className="slots">Нужно бойцов: {group.requiredSlots}</span>
                
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button className="wow-btn" style={{ borderColor: '#aad372', color: '#aad372' }}>
                    📝 Править
                  </button>
                  
                  {/* При клике вызываем функцию удаления и передаем ID именно этого рейда */}
                  <button 
                    className="wow-btn" 
                    style={{ borderColor: '#ff4444', color: '#ff4444' }}
                    onClick={() => handleDelete(group.id)}
                  >
                    ❌ Распустить
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Модальное окно */}
      {isModalOpen && (
        <div className="wow-modal-overlay">
          <div className="wow-modal-box">
            <h3 className="wow-modal-title">⚠️ ВНИМАНИЕ, РЕЙД-ЛИДЕР!</h3>
            <p className="wow-modal-text">
              Вы действительно хотите <span style={{ color: '#ff4444', fontWeight: 'bold' }}>РАСПУСТИТЬ</span> этот отряд?
            </p>
            <div className="wow-modal-actions">
              <button className="wow-btn-submit" onClick={handleConfirmDelete}>
                Да, распустить
              </button>
              <button className="wow-btn" style={{ padding: '11px 20px' }} onClick={() => setIsModalOpen(false)}>
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyGroups;