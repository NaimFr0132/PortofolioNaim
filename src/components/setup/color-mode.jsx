import React,{createContext,useContext,useLayoutEffect,useState} from 'react';
const Theme = createContext(null);
export function ThemeProvider({children}){
  const [resolvedTheme,setTheme] = useState(()=>{try{return localStorage.getItem('naim-portfolio-theme')==='light'?'light':'dark';}catch{return 'dark';}});
  useLayoutEffect(()=>{document.documentElement.dataset.theme=resolvedTheme;try{localStorage.setItem('naim-portfolio-theme',resolvedTheme);}catch{}},[resolvedTheme]);
  return <Theme.Provider value={{resolvedTheme,toggleColorMode:()=>setTheme(v=>v==='dark'?'light':'dark')}}>{children}</Theme.Provider>;
}
export const useColorMode = () => useContext(Theme);
