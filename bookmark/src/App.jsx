import {useState} from 'react'
import './App.css'
import {nanoid} from 'nanoid'
function App() {
  const [string, setString] = useState("")
  const [bookmarks, setBookmarks] = useState([])
  const categories ={
      movies: 'Фильмы',
      music: 'Музыка',
      site: 'Сайты'
    }
  const [category, setCategory] = useState(Object.entries(categories)[0][0])
  
  const handleCatChange =()=>
    {
      setCategory(e.target.value)
      console.log(e.target.value)
    }

  const handleAdd = () => {
    const bookmark ={
      name:string,
      id: nanoid(),
      date: new Date(),
      ready: false,
      category: category
    }
    setBookmarks((v) => [bookmark, ...v])
    console.log(bookmark)
  }
  

  const handleChange = (e) =>{
    setString(e.target.value)

  }
  return (
    <div className='bookmarks'>
      <div className='input'>

        <input onChange={handleChange} value={string} type='text'/>
        <select name="" id="" onChange={handleCatChange}>
          {Object.entries(categories).map((el) => (
            <option value={el[0]}>{el[1]}</option>
          ))}
        </select>
        <button onClick={handleAdd}> input </button>
      </div>
      <div className='bookmark-list'>
        {bookmarks.map((el)=>(
          <div className='bookmark'>
            <input type='checkbox' className='bookmark__checked' checked={el.ready} />
            <br />
            <span className='bookmark__name'>{el.name}</span>
            <br />
            <span className='bookmark__date'>{el.date.toISOString()}</span>
            <br />
            <span className='bookmark__category'>{el.category}</span>
            
          </div>
        ))}
      </div>
    </div>
  )
}

export default App