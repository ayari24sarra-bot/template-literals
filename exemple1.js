import "./styles.css";
export default function App() {
const salutations="salut";
const nom="Rami"
const className="class1"
return (
<div className="App">
<h1 className={`${className}`} >{`${salutations} ${nom}`}</h1>
</div>
);
}