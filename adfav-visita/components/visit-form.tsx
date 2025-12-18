"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"

export function VisitForm() {
  const [isLoading, setIsLoading] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    visitDate: "",
    numberOfPeople: "1",
    receiveUpdates: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("/api/send-visit-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Erro ao enviar confirmação")
      }

      toast.success("Seja bem-vindo a ADFAV", {
        description: "Sua visita foi confirmada com sucesso! O pastor receberá sua confirmação.",
      })

      setFormData({
        name: "",
        email: "",
        phone: "",
        visitDate: "",
        numberOfPeople: "1",
        receiveUpdates: false,
      })
    } catch (error) {
      toast.error("Erro ao confirmar visita", {
        description: "Não foi possível enviar sua confirmação. Tente novamente mais tarde.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left side - Logo */}
      <div className="lg:w-1/2 bg-linear-to-br from-[#4A2BA4] to-[#4A2BA4] flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-md flex items-center justify-center">
          <div className="relative">
            <img
              src="/images/fav-20.png"
              alt="Logo da Igreja ADFAV"
              className="w-64 h-64 lg:w-80 lg:h-80 object-contain drop-shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="lg:w-1/2 flex items-center justify-center p-8 lg:p-16 bg-white">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h1
              className="text-3xl lg:text-4xl font-bold text-foreground mb-2 text-balance"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Planeje sua visita
            </h1>
            <p className="text-muted-foreground text-pretty">
              Estamos felizes em recebê-lo! Preencha o formulário abaixo para planejar sua visita.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">
                Nome completo
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Seu nome"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium">
                Telefone
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="(00) 00000-0000"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="h-12"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="visitDate" className="text-sm font-medium">
                  Data da visita
                </Label>
                <div className="relative">
                  <Input
                    id="visitDate"
                    type="date"
                    value={formData.visitDate}
                    onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                    required
                    className="h-12"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="numberOfPeople" className="text-sm font-medium">
                  Nº de pessoas
                </Label>
                <Input
                  id="numberOfPeople"
                  type="number"
                  min="1"
                  value={formData.numberOfPeople}
                  onChange={(e) => setFormData({ ...formData, numberOfPeople: e.target.value })}
                  required
                  className="h-12"
                />
              </div>
            </div>
            <Button
              type="submit"
              className="w-full h-12 text-base font-semibold bg-[#4A2BA4] hover:bg-[#9684b3]"
              disabled={isLoading}
            >
              {isLoading ? "Enviando..." : "Confirmar visita"}
            </Button>

            <p className="text-xs text-center text-muted-foreground pt-2">
              Ao confirmar, você concorda com nossa política de privacidade e termos de uso.
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
