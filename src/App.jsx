import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [ksiazki, setKsiazki] = useState([]);
const [blad, setBlad] =useState(false)
const [czyLaduje, setCzyLaduje] = useState(true)
const [szukanaFraza, setSzukanaFraza] = useState("")
const [wybranyGatunek, setWybranyGatunek] = useState("wszystkie")
const [kierunekSortowania, setKierunekSortowania] = useState("rosnaco")
const [kryteriumSortowania, setKryteriumSortowania] = useState("rok")

const przefiltrowaneKsiazki = ksiazki.filter((ksiazka)=> 
(ksiazka.tytul.toLowerCase().includes(szukanaFraza.toLowerCase()) || ksiazka.autor.toLowerCase().includes(szukanaFraza.toLowerCase())) &&
(wybranyGatunek === "wszystkie" || wybranyGatunek === ksiazka.gatunek)
)
const unikalneGatunki = [
  ...new Set(ksiazki.map((ksiazka) => ksiazka.gatunek))
]

const sortowanie = kryteriumSortowania === "rok"
? kierunekSortowania === "rosnaco"
? [...przefiltrowaneKsiazki].sort((a, b) => a.rok - b.rok)
: [...przefiltrowaneKsiazki].sort((a, b) => b.rok - a.rok)
:kierunekSortowania === "rosnaco"
? [...przefiltrowaneKsiazki].sort((a, b) => a.tytul.localeCompare(b.tytul))
: [...przefiltrowaneKsiazki].sort((a, b) => b.tytul.localeCompare(a.tytul))


  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}ksiazki.json`)
.then(response => {
  if(!response.ok){
    throw new Error(`Błąd HTTP: ${response.status}`)

  }
  return response.json()
})
.then(dane => {
  setKsiazki(dane)
})
.catch((error)=>{
console.log("Błąd:", error.message)
setBlad(true)
  })
  .finally(() => {
  setCzyLaduje(false)
})
}, []);
return (
  <div>
    <h1 className='text-[var(--kolor-tekstu)] text-4xl text-center mb-[20px] mt-[20px]
 '>Moje książki</h1>
<div className='flex flex-col items-center justify-center gap-2 text-[var(--kolor-tekstu)] min-[1025px]:flex-row min-[1025px]:flex-wrap'>      <label htmlFor='wyszukiwarka' className='szukaj'>
        Szukaj
      </label>
      <input
        id='wyszukiwarka'
        className='search w-[45%] max-w-[320px] min-[601px]:w-[280px] min-[1025px]:w-[250px]'
        placeholder='Szukaj tytułu lub autora...'
        type='text'
        value={szukanaFraza}
        onChange={(e) => {
          setSzukanaFraza(e.target.value);
        }}
      />
      <label htmlFor='gatunek'>Gatunek</label>
      <select
        id='gatunek'
        className='gatunek w-[25%] min-[601px]:w-[160px] min-[1025px]:w-auto'
        onChange={(e) => {
          setWybranyGatunek(e.target.value);
        }}
      >
        <option value='wszystkie'>Wszystkie</option>
        {unikalneGatunki.map((gatunek) => (
          <option key={gatunek} value={gatunek}>
            {gatunek}
          </option>
        ))}
      </select>
      <label htmlFor='sortowanieKryterium'>Sortuj według</label>
      <select
        id='sortowanieKryterium'
        className='sortowanieKryterium w-[25%] min-[601px]:w-[160px] min-[1025px]:w-auto '
        value={kryteriumSortowania}
        onChange={(e) => {
          setKryteriumSortowania(e.target.value);
        }}
      >
        <option value='rok'>Rok</option>
        <option value='tytul'>Tytuł</option>
      </select>
      <label htmlFor='sortowanieKierunek '>Kierunek</label>
      <select
        id='sortowanieKierunek'
        className='sortowanieKierunek w-[25%] min-[601px]:w-[160px] min-[1025px]:w-auto'
        value={kierunekSortowania}
        onChange={(e) => {
          setKierunekSortowania(e.target.value);
        }}
      >
        <option value='rosnaco'>Rosnąco</option>
        <option value='malejaco'>Malejąco</option>
      </select>
    </div>
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 list-none pt-[15px] max-[600px]:gap-5 px-[40px]">
      {czyLaduje && <li>Dane się ładują</li>}
      {!czyLaduje && blad && <li>Dane się nie załadowały</li>}
      {!czyLaduje && !blad && przefiltrowaneKsiazki.length === 0 && (
        <li>Nie znaleziono ksiazek</li>
      )}
      {!czyLaduje &&
        !blad &&
        sortowanie.map((ksiazka) => (
          <BookCard key={ksiazka.id} ksiazka={ksiazka} />
        ))}
    </ul>
  </div>
);

}
function BookCard(props){
return(
  <li tabIndex={0}
   className="hover:shadow-lg dark:hover:shadow-[0_0_15px_var(--kolor-info)] focus-visible:ring-2 focus-visible:ring-red-500  min-h-[200px] bg-[var(--kolor-kafelka)] p-[15px] box-border rounded-[15px] mt-[20px]  ">
    <h2>{props.ksiazka.tytul}</h2>
        <p className='book-info'>{props.ksiazka.autor}</p>
        <p className='book-info'>{props.ksiazka.rok}</p>
        <p className='book-info2'>{props.ksiazka.gatunek}</p>
{props.ksiazka.seria && (
        <p className='book-info2'>{props.ksiazka.seria}</p>

)}
  </li>
)
}

export default App;


