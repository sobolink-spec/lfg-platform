import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux'; // ИЗМЕНИЛИ: Добавили useSelector
import { useNavigate } from 'react-router-dom';
import { addGroup } from '../redux/slices/groupsSlice';

// База рейдов по аддонам
const RAIDS_DATA = [
  // Vanilla
  { id: 'mc', name: 'Огненные Недра', addon: 'Vanilla' },
  { id: 'bwl', name: 'Логово Крыла Тьмы', addon: 'Vanilla' },
  { id: 'aq40', name: "Ан'Кираж", addon: 'Vanilla' },
  { id: 'naxx40', name: 'Наксрамас', addon: 'Vanilla' },
  
  // TBC
  { id: 'mag', name: 'Логово Магтеридона', addon: 'TBC' },
  { id: 'gruul', name: 'Логово Груула', addon: 'TBC' },
  { id: 'ssc', name: 'Змеиное святилище', addon: 'TBC' },
  { id: 'tk', name: 'Крепость Бурь', addon: 'TBC' },
  { id: 'bt', name: 'Черный Храм', addon: 'TBC' },
  { id: 'sunwell', name: 'Плато Солнечного Колодца', addon: 'TBC' },
  { id: 'kara', name: 'Каражан', addon: 'TBC' },

  // WotLK
  { id: 'naxx', name: 'Наксрамас', addon: 'WotLK' },
  { id: 'os', name: 'Обсерватория Сартариона', addon: 'WotLK' },
  { id: 'voa', name: 'Склеп Аркавона', addon: 'WotLK' },
  { id: 'eoe', name: 'Око Вечности', addon: 'WotLK' },
  { id: 'ulduar', name: 'Ульдуар', addon: 'WotLK' },
  { id: 'toc', name: 'Испытание Крестоносца', addon: 'WotLK' },
  { id: 'icc', name: 'Цитадель Ледяной Короны', addon: 'WotLK' },
  { id: 'rs', name: 'Рубиновое святилище', addon: 'WotLK' },
];

function CreateGroup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // --- ДОБАВИЛИ: Вытаскиваем данные нашего персонажа из Redux ---
  const character = useSelector((state) => state.groups.character);

  // Основные стейты для формы
  const [addon, setAddon] = useState('WotLK');
  const [selectedRaid, setSelectedRaid] = useState(null);
  const [raidSize, setRaidSize] = useState('10');
  const [difficulty, setDifficulty] = useState('ОБ');
  const [description, setDescription] = useState('');
  const [voice, setVoice] = useState('');
  const [slots, setSlots] = useState(1);

  // Стейты для кастомного выпадающего списка с поиском
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Локальные стейты для ошибок валидации
  const [raidError, setRaidError] = useState(false);
  const [descError, setDescError] = useState(false);

  // Фильтруем рейды по выбранному аддону И по поисковому запросу
  const filteredRaids = RAIDS_DATA.filter((raid) => {
    const matchesAddon = raid.addon === addon;
    const matchesSearch = raid.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesAddon && matchesSearch;
  });

  // При смене аддона сбрасываем выбранный рейд и поиск
  const handleAddonChange = (e) => {
    setAddon(e.target.value);
    setSelectedRaid(null);
    setSearchQuery('');
    setRaidError(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Логика проверки полей вместо alert 
    setRaidError(false);
    setDescError(false);
    let hasError = false;

    if (!selectedRaid) {
      setRaidError(true);
      hasError = true;
    }
    if (!description.trim()) {
      setDescError(true);
      hasError = true;
    }

    if (hasError) return; // Останавливаем отправку, если есть ошибки

    // Для Ваниллы размер и сложность опускаем, там фиксированные рейды
    const formattedTitle = addon === 'Vanilla' 
      ? selectedRaid.name 
      : `${selectedRaid.name} ${raidSize} ${difficulty}`;

    const newGroup = {
      id: Date.now(),
      title: formattedTitle,
      gameVersion: addon === 'WotLK' ? 'WotLK Classic' : addon === 'TBC' ? 'TBC Classic' : 'Vanilla',
      // Подставляем ник, класс, спек и ГС динамически из профиля
      leader: `${character.name} (${character.className} - ${character.spec}, ${character.gs} GS)`, 
      description,
      voice: voice ? voice : "Голосовая связь не указана",
      requiredSlots: Number(slots)
    };

    dispatch(addGroup(newGroup));
    navigate('/lfg');
  };

  return (
    <div className="form-container" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1 className="page-title">⚔️ Собрать свой отряд</h1>
      <p className="form-subtitle">Выбери рейд, сложность и найди лучших бойцов Азерота.</p>

      <form className="wow-form" onSubmit={handleSubmit}>
        
        {/* Выбор аддона */}
        <div className="form-group">
          <label>Дополнение (Аддон)</label>
          <select className="wow-input" value={addon} onChange={handleAddonChange}>
            <option value="WotLK">WotLK Classic</option> {/* Поправили для соответствия кнопкам на доске */}
            <option value="TBC">TBC Classic</option>
            <option value="Vanilla">Vanilla</option>
          </select>
        </div>

        {/* Кастомный Searchable Dropdown для выбора рейдов */}
        <div className="form-group" style={{ position: 'relative' }}>
          <label>Рейдовое подземелье</label>
          <input 
            type="text" 
            placeholder="Введите название рейда..." 
            className={`wow-input ${raidError ? 'wow-input-error' : ''}`}
            value={selectedRaid ? selectedRaid.name : searchQuery}
            onFocus={() => {
              setIsDropdownOpen(true);
              if (selectedRaid) {
                setSearchQuery(selectedRaid.name);
                setSelectedRaid(null);
              }
            }}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (raidError) setRaidError(false);
            }}
          />
          
          {/*Текст ошибки под инпутом */}
          {raidError && <span className="wow-error-text">⚠️ Выберите подземелье из списка!</span>}
          
          {/* Выпадающий список */}
          {isDropdownOpen && (
            <div className="raid-dropdown" style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              backgroundColor: '#1a120b', border: '1px solid #c79c6e',
              zIndex: 10, maxHeight: '200px', overflowY: 'auto', borderRadius: '4px', marginTop: '5px'
            }}>
              {filteredRaids.length === 0 ? (
                <div style={{ padding: '10px', color: '#aaa', fontSize: '14px' }}>Рейды не найдены...</div>
              ) : (
                filteredRaids.map((raid) => (
                  <div 
                    key={raid.id}
                    onClick={() => {
                      setSelectedRaid(raid);
                      setIsDropdownOpen(false);
                      setRaidError(false);
                    }}
                    style={{
                      padding: '10px', cursor: 'pointer', color: '#f5e3c3',
                      borderBottom: '1px solid #2d1f14', transition: 'background 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#2d1f14'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    {raid.name}
                  </div>
                ))
              )}
            </div>
          )}
          {/* Закрытие дропдауна кликом по фону, если открыт */}
          {isDropdownOpen && <div style={{ position: 'fixed', top: 0, bottom: 0, left: 0, right: 0, zIndex: 9 }} onClick={() => setIsDropdownOpen(false)} />}
        </div>

        {addon !== 'Vanilla' && (
          <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
            <div className="form-group" style={{ flex: 1 }}>
              <label>Размер рейда</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  type="button" 
                  className={`wow-btn ${raidSize === '10' ? 'active' : ''}`}
                  style={{ flex: 1, padding: '10px', background: raidSize === '10' ? '#c79c6e' : 'transparent', color: raidSize === '10' ? '#000' : '#fff' }}
                  onClick={() => setRaidSize('10')}
                >10 игроков</button>
                <button 
                  type="button" 
                  className={`wow-btn ${raidSize === '25' ? 'active' : ''}`}
                  style={{ flex: 1, padding: '10px', background: raidSize === '25' ? '#c79c6e' : 'transparent', color: raidSize === '25' ? '#000' : '#fff' }}
                  onClick={() => setRaidSize('25')}
                >25 игроков</button>
              </div>
            </div>

            <div className="form-group" style={{ flex: 1 }}>
              <label>Сложность</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  type="button" 
                  className={`wow-btn ${difficulty === 'ОБ' ? 'active' : ''}`}
                  style={{ flex: 1, padding: '10px', background: difficulty === 'ОБ' ? '#c79c6e' : 'transparent', color: difficulty === 'ОБ' ? '#000' : '#fff' }}
                  onClick={() => setDifficulty('ОБ')}
                >Обычный (ОБ)</button>
                <button 
                  type="button" 
                  className={`wow-btn ${difficulty === 'ГЕР' ? 'active' : ''}`}
                  style={{ flex: 1, padding: '10px', background: difficulty === 'ГЕР' ? '#c79c6e' : 'transparent', color: difficulty === 'ГЕР' ? '#000' : '#fff' }}
                  onClick={() => setDifficulty('ГЕР')}
                >Героический (ГЕР)</button>
              </div>
            </div>
          </div>
        )}

        {/* Описание / Требования */}
        <div className="form-group">
          <label>Описание / Требования</label>
          <textarea 
            placeholder="Например: Нужен Рога и Хил (РШАМ). Сбор у ворот. Знание тактик обязательно!" 
            className={`wow-input ${descError ? 'wow-input-error' : ''}`} 
            rows="3"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (descError) setDescError(false);
            }}
          ></textarea>
          {descError && <span className="wow-error-text">⚠️ Манифест пуст! Напиши требования к кандидатам.</span>}
        </div>

        {/* Связь */}
        <div className="form-group">
          <label>Голосовая связь</label>
          <input 
            type="text" 
            placeholder="Ссылка на Discord или комната в ТС" 
            className="wow-input"
            value={voice}
            onChange={(e) => setVoice(e.target.value)}
          />
        </div>

        {/* Свободные места */}
        <div className="form-group">
          <label>Сколько человек нужно добрать?</label>
          <input 
            type="number" 
            min="1" 
            max="40" 
            className="wow-input" 
            value={slots}
            onChange={(e) => setSlots(e.target.value)}
          />
        </div>

        <button type="submit" className="wow-btn-submit" style={{ width: '100%', padding: '12px', fontWeight: 'bold' }}>
          ⚔️ Опубликовать сбор в таверне
        </button>
      </form>
    </div>
  );
}

export default CreateGroup;