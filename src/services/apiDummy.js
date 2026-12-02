import axios from 'axios';
// Usa DummyJSON porque tu archivo se llama así
export const apiDummy = axios.create({
    baseURL: 'https://dummyjson.com',
    timeout: 1000,
});