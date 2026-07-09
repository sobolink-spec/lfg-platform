import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    {
      id: 1,
      title: "Цитадель Ледяной Короны 25 ГЕР",
      gameVersion: "WotLK Classic",
      leader: "Thrall (Шаман)",
      description: "Нид фаст нид ЛК! От 5.8к ГС, ачивы в ПМ, тактики знаем, не вагоним.",
      voice: "Discord: discord.gg/horde-lfg",
      requiredSlots: 5
    },
    {
      id: 2,
      title: "Черный Храм 25 ОБ",
      gameVersion: "TBC Classic",
      leader: "IllidanStorm (Охотник)",
      description: "Собираем рейд на Иллидана. Нужны нормальные хилы и элем шаман. Шмот по мейн-спеку.",
      voice: "TS: tbc-tavern.zone",
      requiredSlots: 3
    },
    {
      id: 3,
      title: "Огненные Недра",
      gameVersion: "Vanilla",
      leader: "ClassicFan (Воин)",
      description: "Полутаем Рагнароса. Сбор у входа, иметь при себе химию и огнеупорный шмот!",
      voice: "Голосовая связь не указана",
      requiredSlots: 12
    }
  ],
  myApplications: [],
  // Данные нашего персонажа по умолчанию
  character: {
    name: "Kostya",
    faction: "Horde",
    race: "Орк",
    className: "Шаман",
    spec: "Элементаль",
    gs: "5600"
  }
};

const groupsSlice = createSlice({
  name: 'groups',
  initialState,
  reducers: {
    addGroup: (state, action) => {
      state.items.push(action.payload);
    },
    deleteGroup: (state, action) => {
      state.items = state.items.filter(group => group.id !== action.payload);
      state.myApplications = state.myApplications.filter(id => id !== action.payload);
    },
    applyToGroup: (state, action) => {
      const groupId = action.payload;
      const group = state.items.find(g => g.id === groupId);
      
      if (group && group.requiredSlots > 0 && !state.myApplications.includes(groupId)) {
        group.requiredSlots -= 1;
        state.myApplications.push(groupId);
      }
    },
    // Экшен обновления профиля
    updateCharacter: (state, action) => {
      state.character = { ...state.character, ...action.payload };
    }
  }
});

export const { addGroup, deleteGroup, applyToGroup, updateCharacter } = groupsSlice.actions;
export default groupsSlice.reducer;