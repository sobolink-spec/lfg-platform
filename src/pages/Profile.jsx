import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateCharacter } from '../redux/slices/groupsSlice';

// Справочники данных WoW
const RACES_BY_FACTION = {
  Alliance: ['Человек', 'Ночной Эльф', 'Дворф', 'Гном'],
  Horde: ['Орк', 'Нежить', 'Таурен', 'Тролль']
};

const SPECS_BY_CLASS = {
  'Воин': ['Оружие', 'Неистовство', 'Защита'],
  'Паладин': ['Свет', 'Защита', 'Воздаяние'],
  'Охотник': ['Повелитель зверей', 'Стрельба', 'Выживание'],
  'Разбойник': ['Ликвидация', 'Бой', 'Скрытность'],
  'Жрец': ['Послушание', 'Свет', 'Тьма'],
  'Рыцарь Смерти': ['Кровь', 'Лед', 'Нечестивость'],
  'Шаманы': ['Стихии', 'Совершенствование', 'Исцеление'],
  'Маг': ['Тайная магия', 'Огонь', 'Лед'],
  'Чернокнижник': ['Колдовство', 'Демонология', 'Разрушение'],
  'Друид': ['Баланс', 'Сила зверя', 'Исцеление']
};

function Profile() {
  const dispatch = useDispatch();
  
  // Достаем данные из Redux
  const character = useSelector((state) => state.groups.character);
  const allGroups = useSelector((state) => state.groups.items);
  const myApplications = useSelector((state) => state.groups.myApplications);

  // Локальные стейты для формы редактирования
  const [name, setName] = useState(character.name);
  const [faction, setFaction] = useState(character.faction);
  const [race, setRace] = useState(character.race);
  const [className, setClassName] = useState(character.className);
  const [spec, setSpec] = useState(character.spec);
  const [gs, setGs] = useState(character.gs);

  const [isSaved, setIsSaved] = useState(false);

  // Следим за изменением фракции, чтобы сбросить расу на подходящую
  useEffect(() => {
    const availableRaces = RACES_BY_FACTION[faction];
    if (!availableRaces.includes(race)) {
      setRace(availableRaces[0]);
    }
  }, [faction]);

  // Следим за изменением класса, чтобы сбросить спек на подходящий
  useEffect(() => {
    const availableSpecs = SPECS_BY_CLASS[className] || [];
    if (!availableSpecs.includes(spec)) {
      setSpec(availableSpecs[0] || '');
    }
  }, [className]);

  // Валидация ГС: разрешаем вводить только цифры
  const handleGsChange = (e) => {
    const value = e.target.value;
    // Регулярка убирает всё, кроме цифр
    const onlyNums = value.replace(/[^0-9]/g, '');
    setGs(onlyNums);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateCharacter({ name, faction, race, className, spec, gs }));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000); // Гасим уведомление через 3 секунды
  };

  // Находим карточки рейдов, в которые мы подали заявки
  const appliedGroups = allGroups.filter(group => myApplications.includes(group.id));

  // Динамический цвет фракции для рамки
  const factionColor = faction === 'Horde' ? '#ff4444' : '#00aeff';

  return (
    <div className="lfg-container" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 className="page-title">👤 Личный кабинет героя</h1>
      <p className="form-subtitle">Настройте параметры персонажа, для отображения вашей экипировки.</p>

      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginTop: '20px' }}>
        
        {/* ЛЕВАЯ КОЛОНКА: Настройка персонажа */}
        <div className="group-card" style={{ flex: 1, minWidth: '320px', borderTop: `4px solid ${factionColor}` }}>
          <h3 style={{ color: '#c79c6e', marginBottom: '15px' }}>⚔️ Карточка персонажа</h3>
          
          <form onSubmit={handleSubmit} className="wow-form" style={{ padding: 0, background: 'transparent', border: 'none' }}>
            
            <div className="form-group">
              <label>Имя персонажа (Ник)</label>
              <input type="text" className="wow-input" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Фракция</label>
              <select className="wow-input" value={faction} onChange={(e) => setFaction(e.target.value)}>
                <option value="Horde">Орда (Horde)</option>
                <option value="Alliance">Альянс (Alliance)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Раса</label>
              <select className="wow-input" value={race} onChange={(e) => setRace(e.target.value)}>
                {RACES_BY_FACTION[faction].map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Класс</label>
              <select className="wow-input" value={className} onChange={(e) => setClassName(e.target.value)}>
                {Object.keys(SPECS_BY_CLASS).map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Специализация (Спек)</label>
              <select className="wow-input" value={spec} onChange={(e) => setSpec(e.target.value)}>
                {(SPECS_BY_CLASS[className] || []).map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Уровень экипировки (GearScore / GS)</label>
              <input 
                type="text" 
                maxLength="4" 
                placeholder="Например: 5800" 
                className="wow-input" 
                value={gs} 
                onChange={handleGsChange} // Защита от ввода букв
                required 
              />
            </div>

            <button type="submit" className="wow-btn-submit" style={{ width: '100%', padding: '10px' }}>
              💾 Сохранить изменения
            </button>

            {isSaved && (
              <p style={{ color: '#00ff88', textAlign: 'center', marginTop: '10px', fontSize: '14px' }}>
                ✓ Профиль успешно обновлен в базе данных Азерота!
              </p>
            )}
          </form>
        </div>

        {/* ПРАВАЯ КОЛОНКА: Поданные заявки в рейды */}
        <div style={{ flex: 1.2, minWidth: '320px' }}>
          <h3 style={{ color: '#c79c6e', marginBottom: '15px' }}>⏳ Твои активные заявки ({appliedGroups.length})</h3>
          
          {appliedGroups.length === 0 ? (
            <div className="group-card" style={{ textAlign: 'center', padding: '30px', borderStyle: 'dashed' }}>
              <p style={{ color: '#aaa' }}>Ты пока не подал ни одной заявки в рейды.</p>
              <p style={{ color: '#c79c6e', fontSize: '13px', marginTop: '5px' }}>Оставь отклик на доске объявлений LFG!</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {appliedGroups.map(group => (
                <div key={group.id} className="group-card" style={{ padding: '15px', position: 'relative' }}>
                  <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', justifyContent: 'space-between' }}>
                    <h4 style={{ margin: 0, color: '#f5e3c3' }}>{group.title}</h4>
                    <span className="badge" style={{ margin: 0 }}>{group.gameVersion}</span>
                  </div>
                  <p style={{ fontSize: '13px', color: '#aaa', margin: '5px 0' }}>👑 РЛ: {group.leader}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px', fontSize: '12px' }}>
                    <span style={{ color: '#aad372' }}>🔊 {group.voice}</span>
                    <span style={{ color: '#00ff88', fontWeight: 'bold', padding: '2px 8px', border: '1px solid #00ff88', borderRadius: '4px' }}>
                      Ожидание инвайта ⏳
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Profile;