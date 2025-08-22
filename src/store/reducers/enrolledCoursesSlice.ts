import {createSlice} from '@reduxjs/toolkit';


const initialState: number[] = [];

const enrolledCoursesSlice = createSlice({
  name: 'enrolledCourses',
  initialState,
  reducers: {
    setEnrolledCourses: (state, action) => {
      return action.payload;
    },
  },
});

export const {setEnrolledCourses} = enrolledCoursesSlice.actions;

export default enrolledCoursesSlice.reducer;
