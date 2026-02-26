import './style.css'
import Plus from '../../assets/plus-icon.png'

function Header() {

  return (
    <header>
        <div className="header-texts">
          <h1 className="header-title">Orçamentos</h1>
          <p className="header-info">Você tem 0 itens em rascunho</p>
        </div>
        <button className="header-button"><img src={Plus} alt="" className='img-button'/>Novo</button>
    </header>
  )
}

export default Header
