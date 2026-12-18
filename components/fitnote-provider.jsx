'use client';
import {createContext,useContext,useState} from 'react';
const FitnoteContext=createContext(null);
export function FitnoteProvider({children}){
 const [answers,setAnswers]=useState({});const [preferences,setPreferences]=useState({});
 return <FitnoteContext.Provider value={{answers,setAnswers,preferences,setPreferences}}>{children}</FitnoteContext.Provider>;
}
export function useFitnote(){const value=useContext(FitnoteContext);if(!value)throw Error('FitnoteProvider is required');return value;}
