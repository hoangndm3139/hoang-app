import {createSlice} from '@reduxjs/toolkit';

type InitStateType = LoginResponse & {
  user_id: number;
};
const initialState: InitStateType = {
  user_id: 0,
  token: '',
  user_email: '',
  user_nicename: '',
  user_display_name: '',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      return {...state, ...action.payload};
    },
    clearUser: () => initialState,
  },
});

export const {setUser, clearUser} = userSlice.actions;

export default userSlice.reducer;
