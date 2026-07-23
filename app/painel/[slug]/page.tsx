import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import { EditarWhatsapp } from './editar-whatsapp'

export default async function PainelAdmin({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const { data: cliente } = await supabase.from('clientes').select('*').eq('slug', slug).single()

  if (!cliente) {
    notFound()
  }

  const { count: totalVisitas } = await supabase
    .from('visitas')
    .select('*', { count: 'exact', head: true })
    .eq('cliente_id', cliente.id)

  const { data: cliques } = await supabase
    .from('eventos_cliques')
    .select('tipo_evento')
    .eq('cliente_id', cliente.id)

  const contagemPorTipo: Record<string, number> = {}
  ;(cliques || []).forEach((c) => {
    contagemPorTipo[c.tipo_evento] = (contagemPorTipo[c.tipo_evento] || 0) + 1
  })

  const { data: ultimasVisitas } = await supabase
    .from('visitas')
    .select('criado_em, dispositivo')
    .eq('cliente_id', cliente.id)
    .order('criado_em', { ascending: false })
    .limit(10)

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold mb-1">Painel - {cliente.nome_negocio}</h1>
      <p className="text-gray-500 mb-8">Plano: {cliente.plano}</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
        <Card titulo="Visitas totais" valor={totalVisitas || 0} />
        {Object.entries(contagemPorTipo).map(([tipo, qtd]) => (
          <Card key={tipo} titulo={'Cliques - ' + tipo} valor={qtd} />
        ))}
      </div>

      <div className="mb-10 border rounded-lg p-4">
        <h2 className="text-xl font-bold mb-3">Numero do WhatsApp</h2>
        <EditarWhatsapp clienteId={cliente.id} numeroAtual={cliente.telefone_whatsapp} />
      </div>

      <h2 className="text-xl font-bold mb-3">Ultimas visitas</h2>
      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left border-b">
            <th className="py-2">Data/hora</th>
            <th className="py-2">Dispositivo</th>
          </tr>
        </thead>
        <tbody>
          {(ultimasVisitas || []).map((v, i) => (
            <tr key={i} className="border-b">
              <td className="py-2">{new Date(v.criado_em).toLocaleString('pt-BR')}</td>
              <td className="py-2">{v.dispositivo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}

function Card({ titulo, valor }: { titulo: string; valor: number }) {
  return (
    <div className="border rounded-lg px-4 py-4 text-center">
      <p className="text-3xl font-bold">{valor}</p>
      <p className="text-sm text-gray-500">{titulo}</p>
    </div>
  )
}