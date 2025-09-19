import { configureStore } from '@reduxjs/toolkit';
import tasksSlice from './taskSlice';

const store = configureStore({
  reducer: tasksSlice,
});
export default store;
