'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function NovoCliente() {
  const [msg, setMsg] = useState('')
  const [salvando, setSalvando] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSalvando(true)
    setMsg('')

    const form = new FormData(e.currentTarget)

    const paraLista = (texto: string) =>
      texto.split('\n').map((l) => l.trim()).filter((l) => l.length > 0)

    const payload = {
      nome_negocio: form.get('nome_negocio') as string,
      slug: form.get('slug') as string,
      nicho: form.get('nicho') as string,
      telefone_whatsapp: form.get('telefone_whatsapp') as string,
      endereco: form.get('endereco') as string,
      instagram: form.get('instagram') as string,
      proprietario: form.get('proprietario') as string,
      posicionamento: form.get('posicionamento') as string,
      plano: form.get('plano') as string,
      valor_setup: Number(form.get('valor_setup')),
      valor_mensalidade: Number(form.get('valor_mensalidade')) || 0,
      tema_visual: form.get('tema_visual') as string,
      servicos: paraLista(form.get('servicos') as string),
      produtos: paraLista(form.get('produtos') as string),
      diferenciais: paraLista(form.get('diferenciais') as string),
    }

    const { error } = await supabase.from('clientes').insert(payload)

    if (error) {
      setMsg('Erro: ' + error.message)
    } else {
      setMsg('Cliente salvo com sucesso! Acesse em /' + payload.slug)
      e.currentTarget.reset()
    }
    setSalvando(false)
  }

  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold mb-6">Cadastrar novo cliente</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Campo label="Nome do negocio" name="nome_negocio" required />
        <Campo label="Slug (url, sem espacos)" name="slug" required />
        <Campo label="Nicho" name="nicho" />
        <Campo label="Proprietario" name="proprietario" />
        <Campo label="WhatsApp (ex: 5537999999999)" name="telefone_whatsapp" required />
        <Campo label="Endereco / regiao" name="endereco" />
        <Campo label="Instagram" name="instagram" />
        <Campo label="Posicionamento (frase curta)" name="posicionamento" />

        <div>
          <label className="block text-sm font-medium mb-1">Plano</label>
          <select name="plano" className="w-full border rounded px-3 py-2">
            <option value="entrada">Entrada</option>
            <option value="premium">Premium</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Tema visual</label>
          <select name="tema_visual" className="w-full border rounded px-3 py-2">
            <option value="classico">Classico</option>
            <option value="moderno">Moderno</option>
            <option value="premium_3d">Premium 3D</option>
          </select>
        </div>

        <Campo label="Valor setup (R$)" name="valor_setup" type="number" />
        <Campo label="Valor mensalidade (R$)" name="valor_mensalidade" type="number" />

        <AreaTexto label="Servicos (um por linha)" name="servicos" />
        <AreaTexto label="Produtos (um por linha)" name="produtos" />
        <AreaTexto label="Diferenciais (um por linha)" name="diferenciais" />

        <button
          type="submit"
          disabled={salvando}
          className="bg-black text-white px-6 py-3 rounded font-semibold disabled:opacity-50"
        >
          {salvando ? 'Salvando...' : 'Salvar cliente'}
        </button>

        {msg && <p className="mt-2 text-sm">{msg}</p>}
      </form>
    </main>
  )
}

function Campo({ label, name, type = 'text', required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input name={name} type={type} required={required} className="w-full border rounded px-3 py-2" />
    </div>
  )
}

function AreaTexto({ label, name }: { label: string; name: string }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <textarea name={name} rows={3} className="w-full border rounded px-3 py-2" />
    </div>
  )
}