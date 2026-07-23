import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import { RegistrarVisita, BotaoRastreado } from './tracking'

export default async function SitePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { data: cliente } = await supabase.from('clientes').select('*').eq('slug', slug).single()

  if (!cliente) {
    notFound()
  }

  const linkWhatsapp = 'https://wa.me/' + cliente.telefone_whatsapp
  const servicos: string[] = cliente.servicos || []
  const produtos: string[] = cliente.produtos || []
  const diferenciais: string[] = cliente.diferenciais || []

  return (
    <main className="min-h-screen bg-white">
      <RegistrarVisita clienteId={cliente.id} />
      <section className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl font-bold mb-2">{cliente.nome_negocio}</h1>
        {cliente.posicionamento && <p className="text-lg text-gray-500 mb-4">{cliente.posicionamento}</p>}
        <p className="text-gray-600 mb-1">{cliente.endereco}</p>
        {cliente.instagram && <p className="text-gray-500 mb-4">{cliente.instagram}</p>}
        {cliente.nota_google && <p className="text-yellow-500 font-semibold mb-6">Nota {cliente.nota_google} - {cliente.qtd_avaliacoes_google} avaliacoes</p>}

        <BotaoRastreado clienteId={cliente.id} tipoEvento="whatsapp" href={linkWhatsapp} className="inline-block bg-green-500 text-white font-semibold px-8 py-4 rounded-full hover:bg-green-600 transition mb-12">
          Falar no WhatsApp
        </BotaoRastreado>

        {servicos.length > 0 && (
          <div className="text-left mb-10">
            <h2 className="text-2xl font-bold mb-4 text-center">Servicos</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {servicos.map((s, i) => <li key={i} className="border rounded-lg px-4 py-3">{s}</li>)}
            </ul>
          </div>
        )}

        {produtos.length > 0 && (
          <div className="text-left mb-10">
            <h2 className="text-2xl font-bold mb-4 text-center">Produtos e solucoes</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {produtos.map((p, i) => <li key={i} className="border rounded-lg px-4 py-3">{p}</li>)}
            </ul>
          </div>
        )}

        {diferenciais.length > 0 && (
          <div className="text-left">
            <h2 className="text-2xl font-bold mb-4 text-center">Diferenciais</h2>
            <ul className="space-y-2">
              {diferenciais.map((d, i) => (
                <li key={i} className="flex items-start gap-2"><span>-</span><span>{d}</span></li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </main>
  )
}