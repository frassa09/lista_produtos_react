import { categorias } from "../utils/lista_produtos";
import './AdicionarProdutoScreen.css'


export default function AdicionarProdutoScreen(){

    return(
        <div>
            <h1>Adicionar Produto</h1>

            <div className="container_main">
                <h3>Nome</h3>
                <input type="text" placeholder="Ex: Console Playstation 5"></input>
                <h3>Preço</h3>
                <input type="number" placeholder="Ex: 3000" />
                <h3>Categoria</h3>
                <select>
                    <option value={''} disabled={true} selected={true}>Selecione uma categoria</option>
                    <option value={categorias.acessorios}>{categorias.acessorios}</option>
                    <option value={categorias.cameras}>{categorias.cameras}</option>
                    <option value={categorias.consoles}>{categorias.consoles}</option>
                    <option value={categorias.laptops}>{categorias.laptops}</option>
                    <option value={categorias.smartphones}>{categorias.smartphones}</option>
                    <option value={categorias.tablets}>{categorias.tablets}</option>
                </select>
            </div>
        </div>
    )
}