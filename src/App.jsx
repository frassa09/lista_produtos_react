import { useState } from 'react'
import './App.css'
import { Link, Route, Routes } from 'react-router-dom'
import AdicionarProdutoScreen from './tabs/AdicionarProdutoScreen'

function App() {


  return (
    <div className='container_main'>
      <header>
        <nav>
          <Link to='/adicionar_produto'>Adicionar Produto</Link>
        </nav>
      </header>
      <main className='main'>
        <Routes>
          <Route path='/adicionar_produto' element={<AdicionarProdutoScreen></AdicionarProdutoScreen>}></Route>
        </Routes>
      </main>
      <footer>

      </footer>
    </div>
  )
}

export default App
