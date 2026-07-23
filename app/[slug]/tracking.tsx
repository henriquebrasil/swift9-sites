'use client'
import { useEffect } from 'react'

const SUPABASE_URL = 'https://vqjzpxermgdhoxoxefdw.supabase.co'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZxanpweGVybWdkaG94b3hlZmR3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM2MTYzNDYsImV4cCI6MjA5OTE5MjM0Nn0.T-gee0jcV8GbCG9LgAN_Sb26-4KtkjEkEt-49uMbWOo'

function gravar(tabela: string, dados: object) {
  console.log('TENTANDO GRAVAR EM', tabela, dados)
  fetch(`${SUPABASE_URL}/rest/v1/${tabela}`, {
    method: 'POST',
    keepalive: true,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(dados),
  })
    .then(async (res) => {
      const texto = await res.text()
      console.log('RESPOSTA GRAVACAO', tabela, res.status, texto)
    })
    .catch((err) => {
      console.error('ERRO GRAVACAO', tabela, err)
    })
}

export function RegistrarVisita({ clienteId }: { clienteId: string }) {
  useEffect(() => {
    const dispositivo = /Mobi|Android/i.test(navigator.userAgent) ? 'mobile' : 'desktop'
    gravar('visitas', {
      cliente_id: clienteId,
      user_agent: navigator.userAgent,
      referrer: document.referrer || null,
      dispositivo,
    })
  }, [clienteId])
  return null
}

export function BotaoRastreado({
  clienteId,
  tipoEvento,
  href,
  className,
  children,
}: {
  clienteId: string
  tipoEvento: string
  href: string
  className?: string
  children: React.ReactNode
}) {
  function handleClick() {
    gravar('eventos_cliques', {
      cliente_id: clienteId,
      tipo_evento: tipoEvento,
    })
  }
  return (
    <a href={href} onClick={handleClick} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}