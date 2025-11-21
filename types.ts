export enum GameType {
  DASHBOARD = 'DASHBOARD',
  MAP_PUZZLE = 'MAP_PUZZLE',
  LANDMARK_PUZZLE = 'LANDMARK_PUZZLE',
  FOOD_MATCH = 'FOOD_MATCH',
  WORD_PUZZLE = 'WORD_PUZZLE',
  ZELLIJ_PUZZLE = 'ZELLIJ_PUZZLE',
  SAHARA_ADVENTURE = 'SAHARA_ADVENTURE',
}

export interface PuzzlePiece {
  id: number;
  currentPos: number; // Index in the grid
  correctPos: number; // Index in the original image
  isEmpty?: boolean;
}

export interface FoodItem {
  id: number;
  type: 'tagine' | 'couscous' | 'tea' | 'lantern' | 'camel' | 'olive';
  row: number;
  col: number;
}

export interface WordGameData {
  word: string;
  definition: string;
  hint: string;
}

export interface AdventureStop {
  name: string;
  riddle: string;
  solved: boolean;
}

export const PLACES = ['Agadir', 'Marrakesh', 'Ouarzazate', 'Merzouga', 'Fez'];
