import { Link } from 'react-router-dom'
import { produtos } from '../data/produtos'

function Listagem() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Listagem de produtos</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {produtos.map((produto) => (
          <div key={produto.id} className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-lg font-semibold">{produto.nome}</h3>
            <p className="text-gray-600 mb-3">R$ {produto.preco}</p>
            <Link
              to={`/item/${produto.id}`}
              className="text-blue-600 font-medium hover:underline"
            >
              Ver detalhes →
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Listagem