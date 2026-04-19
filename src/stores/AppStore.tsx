// ==========================================
// 场景状态管理 - 简化版（无放置模式）
// ==========================================

import { createContext, useContext, useReducer, type ReactNode, type Dispatch } from 'react';
import type { SceneObject, GeometryType, ToolbarState } from '../types';

interface AppState {
  objects: SceneObject[];
  toolbar: ToolbarState;
  selectedObjectId: string | null;
  gridSize: number;
}

type AppAction =
  | { type: 'ADD_OBJECT'; payload: SceneObject }
  | { type: 'REMOVE_OBJECT'; payload: string }
  | { type: 'UPDATE_OBJECT'; payload: { id: string; updates: Partial<SceneObject> } }
  | { type: 'SET_TOOL'; payload: GeometryType }
  | { type: 'SET_COLOR'; payload: string }
  | { type: 'TOGGLE_DELETE_MODE' }
  | { type: 'SELECT_OBJECT'; payload: string | null }
  | { type: 'CLEAR_ALL' }
  | { type: 'LOAD_PRESET'; payload: SceneObject[] };

const initialState: AppState = {
  objects: [],
  toolbar: {
    selectedTool: 'cube',
    selectedColor: '#FF6B6B',
    isDeleteMode: false,
  },
  selectedObjectId: null,
  gridSize: 10,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_OBJECT':
      return { ...state, objects: [...state.objects, action.payload] };
    case 'REMOVE_OBJECT':
      return {
        ...state,
        objects: state.objects.filter((obj) => obj.id !== action.payload),
        selectedObjectId: state.selectedObjectId === action.payload ? null : state.selectedObjectId,
      };
    case 'UPDATE_OBJECT':
      return {
        ...state,
        objects: state.objects.map((obj) =>
          obj.id === action.payload.id ? { ...obj, ...action.payload.updates } : obj
        ),
      };
    case 'SET_TOOL':
      return { ...state, toolbar: { ...state.toolbar, selectedTool: action.payload, isDeleteMode: false } };
    case 'SET_COLOR':
      return { ...state, toolbar: { ...state.toolbar, selectedColor: action.payload } };
    case 'TOGGLE_DELETE_MODE':
      return { ...state, toolbar: { ...state.toolbar, isDeleteMode: !state.toolbar.isDeleteMode } };
    case 'SELECT_OBJECT':
      return { ...state, selectedObjectId: action.payload };
    case 'CLEAR_ALL':
      return { ...state, objects: [], selectedObjectId: null };
    case 'LOAD_PRESET':
      return { ...state, objects: action.payload, selectedObjectId: null };
    default:
      return state;
  }
}

const AppStateContext = createContext<AppState>(initialState);
const AppDispatchContext = createContext<Dispatch<AppAction>>(() => {});

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>
        {children}
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  return useContext(AppStateContext);
}

export function useAppDispatch() {
  return useContext(AppDispatchContext);
}
