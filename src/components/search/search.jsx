import './style.css'
import SearchIcon from '../../assets/search.png'
import Filter from '../../assets/filter.png'

function Search() {

  return (
    <section className='search-container'>
      <article className='search-input-container'>
        <img src={SearchIcon} alt="" className='search-input-image'/>
        <input type="text" placeholder='Titulo ou cliente' className="search-input" />
      </article>
      <img src={Filter} alt="" className='filter-icon'/>
    </section>
  )
}

export default Search
