import "./styles.css";
import React,{useState} from 'react'
const diplomes=['bac','technicien','technicien specialisé','licence','master']
const salutations="salut";
const nom="Rami"

export default function App() {
const [current,setCurrent]=useState(0)

return (
<div className="App">
<h1 >{`${salutations} ${nom}`}</h1>
<ul>
{diplomes.map((d,i)=>{
let className=''
if(current===i){className='class1 active'}else{className='class1'}
   return (<li className={`${className}`} key={d}
onClick={()=>setCurrent(i)}>{d}</li>)
})}
</ul>
</div>
);
}