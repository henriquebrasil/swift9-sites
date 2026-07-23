'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export function EditarWhatsapp({ clienteId, numeroAtual }: { clienteId: string; numeroAtual: string }) {
  const [numero, setNumero] = useState(numeroAtual)
  const [salvando, setSalvando] = useState(false)
  const [msg, setMsg] = useState('')

  async function salvar() {
    setSalvando(true)
    setMsg('')
    const { error } = await supabase
      .from('clientes')
      .update({ telefone_whatsapp: numero })
      .eq('id', clienteId)

    setMsg(error ? 'Erro ao salvar: ' + error.message : 'Salvo com sucesso!')
    setSalvando(false)
  }

  return (
    <div>
      <input
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
        className="border rounded px-3 py-2 w-full mb-2"
        placeholder="5537999999999"
      />
      <button
        onClick={salvar}
        disabled={salvando}
        className="bg-black text-white px-4 py-2 rounded font-semibold disabled:opacity-50"
      >
        {salvando ? 'Salvando...' : 'Salvar numero'}
      </button>
      {msg && <p className="text-sm mt-2">{msg}</p>}
    </div>
  )
}