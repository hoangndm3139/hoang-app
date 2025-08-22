import {createSlice} from '@reduxjs/toolkit';

export type CategoryType = {
  id: number;
  name: string;
};

const initialState: CategoryType[] = [
  {
    id: 0,
    name: '',
  },
];

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    setCategories: (state, action) => {
      return action.payload;
    },
  },
});

export const {setCategories} = categoriesSlice.actions;

export default categoriesSlice.reducer;
