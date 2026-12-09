export interface Club {
  id: string,
  name: string,
  city: string,
  country: string,
  founded: number
}

// Action - це discriminated union type (розмічене об'єднання типів)
// Тип Action може бути одним із кількох варіантів
// type — це дискримінатор, за ним TypeScript розуміє,
// який саме варіант union зараз використовується
// payload — це дані, які потрібні reducer, щоб змінити state
export type Action =
  | { type: 'ADD_CLUB'; payload: Club }
  | { type: 'UPDATE_CLUB'; payload: Club }
  | { type: 'DELETE_CLUB'; payload: string }
  | { type: 'LOAD_CLUBS'; payload: Club[] }