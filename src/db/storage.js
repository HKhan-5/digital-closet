import { get, set } from 'idb-keyval';
export const loadCloset = () => get('closet');
export const saveCloset = data => set('closet', data);
