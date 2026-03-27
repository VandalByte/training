import { useState } from 'react'
import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './components/Home'
import Contact from './components/Contact'
import About from './components/About'
import NotFound from './components/NotFound'
import LoginForm from './components/LoginForm'
import DepartmentForm from './components/DepartmentForm'
import SkillForm from './components/SkillForm'
import ProductList from './components/ProductList'
// import AddProduct from './components/AddStudent'

function App() {

  return (
    <>
    <nav>
      <ul>
        <li><Link to='/'>Home</Link></li>
        <li><Link to='/about'>About</Link></li>
        <li><Link to='/contact'>Contact</Link></li>
        <li><Link to='/login'>Login</Link></li>
        <li><Link to='/department'>Department Form</Link></li>
        <li><Link to='/skill'>Skills Form</Link></li>
        <li><Link to='/product'>Products</Link></li>
        <li><Link to='/addproduct'>Add Products</Link></li>
      </ul>
    </nav>
     <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/login' element={<LoginForm />}/>
      <Route path='/contact' element={<Contact />}/>
      <Route path='/about' element={<About />}/>
      <Route path='/department' element={<DepartmentForm />}/>
      <Route path='/skill' element={<SkillForm />}/>
      <Route path='/product' element={<ProductList />}/>
      {/* <Route path='/addproduct' element={<AddProduct />}/> */}
      <Route path='*' element={<NotFound />}/>
     </Routes>
    </>
  )
}

export default App
