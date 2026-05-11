import {Link, useNavigate} from 'react-router-dom'
import './Style.css'
import Logo from '../Asset/Logo/freshcart-logo.svg'
import { Nav, Navbar,} from 'react-bootstrap'
import { useSearch } from './SearchContext'

const Header = () => {
  const {search, setSearch} = useSearch();
  const navigate = useNavigate();

  const handleSearch =(e) =>{
    e.preventDefault();
    setSearch(e.target.value); //Global search
    navigate("/products")
  }

  return (
    <>
        <section className='bg-light'>
            <div className='container'>
              <nav>
                <div className='navigation'>
                    <Link to='/'><img src={Logo} alt='Shop-logo' className='logo my-3' /></Link>
                      <input value={search} onChange={handleSearch} className='searchbar mx-5' type='search' placeholder='Search Products...' />
                    <Link className='navicons'><i className="bi bi-balloon-heart"></i></Link>
                    <Link className='navicons'><i className="bi bi-person"></i></Link>
                    <Link className='navicons' to="/cart"><i className="bi bi-bag-dash"></i></Link>
                </div>
                <Navbar expand="lg">
                <Navbar.Toggle aria-controls='basic-navbar-nav' />
                <Navbar.Collapse id='basic-navbar-nav'>
                  <Nav className='ms-auto'>
                <div className='navbar'>
                  <ul className='navlinks'>
                    <li><Link className='link' to='/'>Home</Link></li>
                    <li><Link className='link' to='/products'>Product</Link></li>
                    <li><Link className='link' to='/blog'>Blog</Link></li>
                    <li><Link className='link' to='/about'>About</Link></li>
                    <li><Link className='link' to='/contact'>Contact</Link></li>
                  </ul>
                </div>
                  </Nav>
                </Navbar.Collapse>
                </Navbar>
              </nav>
            </div>
        </section>
    </>
  )
}

export default Header
