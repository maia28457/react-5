import { useParams, Link } from 'react-router-dom'
import { produtos } from '../data/produtos'

function Detalhes() {
  const { id } = useParams()
  const produto = produtos.find((p) => p.id === Number(id))

  if (!produto) {
    return (
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-2">Item não encontrado 😕</h2>
        <p className="text-gray-600 mb-4">Não existe item com o ID {id}.</p>
        <Link to="/listagem" className="text-blue-600 hover:underline">
          ← Voltar para a listagem
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <p className="text-sm text-gray-500 mb-1">ID capturado da URL: {id}</p>
      <h2 className="text-2xl font-bold mb-2">{produto.nome}</h2>
      <p className="text-gray-700 mb-2">{produto.descricao}</p>
      <p className="text-xl font-semibold text-green-600 mb-4">R$ {produto.preco}</p>
      <Link to="/listagem" className="text-blue-600 hover:underline">
        ← Voltar para a listagem
      </Link>
    </div>
  )
}

export default Detalhes