export const linkedIn = 'https://www.linkedin.com/in/naim-fakhrudin-528363277/';
export const github = 'https://github.com/NaimFr0132';
export const whatsapp = 'https://wa.me/6289652180429';
export const instagram = 'https://www.instagram.com/naimn366/';
export const projects = [
  { id:'school', title:'School Information System', label:'FULL STACK / THESIS', tone:'lilac', span:5, summary:'One school system, three dashboards. React connects to an Express API backed by PostgreSQL, with access by role and an audit trail.', stack:['React','Express','PostgreSQL'], nodes:['React','REST API','PostgreSQL'], url:github+'/Skripsi_CIA_TRIAD' },
  { id:'amira', title:'AMIRA', label:'APPLIED NLP / UMS LIBRARY', tone:'peach', span:3, summary:'I built the Python NLP layer for the UMS library assistant: IndoBERT intent classification, an LLM normalization step, and a dataset of informal words and typo corrections.', stack:['Python','IndoBERT','LLM API'], nodes:['Text','Normalize','Intent'] },
  { id:'isyara', title:'ISYARA', label:'BISINDO / ACCESSIBILITY', tone:'blue', span:4, summary:'Indonesian text becomes a BISINDO fingerspelling video. I built the React and FastAPI flow with validation before Remotion renders the result.', stack:['FastAPI','MediaPipe','Remotion'], nodes:['Text','Letters','Video'] },
  { id:'steam', title:'Steam Genre Prediction', label:'MACHINE LEARNING', tone:'green', span:7, summary:'A Random Forest experiment on historical game data. My work covered preprocessing, feature engineering, visualization, and model evaluation.', stack:['Python','pandas','scikit-learn'], nodes:['Clean','Features','Evaluate'], url:github+'/Prediksi_Genre_Game_Steam2027' },
  { id:'spacerun', title:'SpaceRun', label:'UNITY / EDUCATIONAL GAME', tone:'gold', span:5, summary:'A 3D computational thinking game with binary puzzles and NavMesh characters. I tested collisions and gameplay, then debugged issues I found.', stack:['Unity','C#','NavMesh'], nodes:['Explore','Solve','Advance'], url:github+'/Game_Edu_SpaceRun' }
];
