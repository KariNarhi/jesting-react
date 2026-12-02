import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "./createStore";
import type { RootState } from "./reducers";

// Redux data flow (6/6): READING AND DISPATCHING FROM COMPONENTS
// Pre-typed versions of the react-redux hooks; use these instead of the plain ones.
// useAppDispatch: get `dispatch` to send actions/thunks to the store.
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
// useAppSelector: read part of the state; the component re-renders when that part changes.
export const useAppSelector = useSelector.withTypes<RootState>();
