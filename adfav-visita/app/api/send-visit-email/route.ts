import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, visitDate, numberOfPeople, receiveUpdates } = body

    // Validação básica
    if (!name || !email || !phone || !visitDate || !numberOfPeople) {
      return NextResponse.json({ error: "Todos os campos são obrigatórios" }, { status: 400 })
    }

    // Formatar a data para exibição
    const formattedDate = new Date(visitDate).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })

    // Corpo do e-mail com mensagem de boas-vindas
    const emailBody = `
      Seja bem-vindo a ADFAV!
      
      Nova Confirmação de Visita
      
      Dados do Visitante:
      - Nome: ${name}
      - Email: ${email}
      - Telefone: ${phone}
      - Data da Visita: ${formattedDate}
      - Número de Pessoas: ${numberOfPeople}
      - Deseja receber atualizações: ${receiveUpdates ? "Sim" : "Não"}
      
      ---
      Este é um e-mail automático do sistema de planejamento de visitas da ADFAV.
    `

    console.log("[v0] E-mail que seria enviado ao pastor:")
    console.log(emailBody)

    // NOTA: Para implementar o envio real de e-mail, você precisará:
    // 1. Adicionar uma integração de e-mail (como Resend)
    // 2. Configurar a variável de ambiente PASTOR_EMAIL na seção Vars do sidebar
    // 3. Descomentar o código abaixo:

    // const { Resend } = await import("resend")
    // const resend = new Resend(process.env.RESEND_API_KEY)
    //
    // await resend.emails.send({
    //   from: "noreply@adfav.com.br",
    //   to: process.env.PASTOR_EMAIL || "pastor@adfav.com.br",
    //   subject: "Seja bem-vindo a ADFAV - Nova Confirmação de Visita",
    //   text: emailBody,
    // })

    return NextResponse.json({
      success: true,
      message: "Confirmação enviada com sucesso!",
    })
  } catch (error) {
    console.error("[v0] Erro ao processar confirmação:", error)
    return NextResponse.json({ error: "Erro ao processar confirmação" }, { status: 500 })
  }
}
