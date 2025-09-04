"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, FileText, Calendar, User, Hash } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

// Datos de ejemplo basados en el caso de uso
const contractData = {
  numeroContrato: "CONT-2024-001",
  fechaEmisionContrato: "2024-01-01",
  fechaInicioContrato: "2024-02-01",
  fechaFinContrato: "2024-06-30",
  numeroProyecto: "PROY-2024-005",
  estudiante: {
    nombreEstudiante: "Juan Carlos",
    apellidoEstudiante: "Pérez García",
    dniEstudiante: "12345678",
    correoInstitucional: "juan.perez@universidad.edu",
  },
  estadoContrato: "Emitido",
  proyecto: {
    titulo: "Desarrollo de Sistema Web para Gestión de Inventarios",
    empresa: "TechSolutions S.A.",
    supervisor: "Ing. María González",
  },
}

export function ContractManagement() {
  const [contractStatus, setContractStatus] = useState<"Emitido" | "Confirmado" | "No Confirmado">("Emitido")
  const [isProcessing, setIsProcessing] = useState(false)
  const { toast } = useToast()

  const handleConfirmContract = async () => {
    setIsProcessing(true)

    // Simular procesamiento
    setTimeout(() => {
      setContractStatus("Confirmado")
      setIsProcessing(false)
      toast({
        title: "Contrato Confirmado",
        description: `El contrato ha sido confirmado con éxito! Las actividades comienzan en la fecha: ${contractData.fechaInicioContrato}`,
        duration: 5000,
      })
    }, 1500)
  }

  const handleRejectContract = async () => {
    setIsProcessing(true)

    // Simular procesamiento
    setTimeout(() => {
      setContractStatus("No Confirmado")
      setIsProcessing(false)
      toast({
        title: "Contrato Rechazado",
        description: "El contrato ha sido rechazado",
        variant: "destructive",
        duration: 5000,
      })
    }, 1500)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Emitido":
        return (
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
            Emitido
          </Badge>
        )
      case "Confirmado":
        return (
          <Badge variant="default" className="bg-green-100 text-green-800">
            Confirmado
          </Badge>
        )
      case "No Confirmado":
        return (
          <Badge variant="destructive" className="bg-red-100 text-red-800">
            No Confirmado
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="bg-white shadow-lg">
        <CardHeader className="bg-white border-b">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-100 rounded-lg">
              <FileText className="h-6 w-6 text-indigo-600" />
            </div>
            <div>
              <CardTitle className="text-xl text-gray-900">Aceptar/Rechazar Contrato</CardTitle>
              <CardDescription className="text-gray-600">
                Confirmación de contrato de prácticas profesionales
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          {/* Información del Contrato */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Hash className="h-5 w-5 text-indigo-600" />
                Detalles del Contrato
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Número de Contrato:</span>
                  <span className="font-medium">{contractData.numeroContrato}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Estado:</span>
                  {getStatusBadge(contractStatus)}
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fecha de Emisión:</span>
                  <span className="font-medium">{contractData.fechaEmisionContrato}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fecha de Inicio:</span>
                  <span className="font-medium">{contractData.fechaInicioContrato}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fecha de Fin:</span>
                  <span className="font-medium">{contractData.fechaFinContrato}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <User className="h-5 w-5 text-indigo-600" />
                Información del Estudiante
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Nombre:</span>
                  <span className="font-medium">
                    {contractData.estudiante.nombreEstudiante} {contractData.estudiante.apellidoEstudiante}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">DNI:</span>
                  <span className="font-medium">{contractData.estudiante.dniEstudiante}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Correo:</span>
                  <span className="font-medium text-sm">{contractData.estudiante.correoInstitucional}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Información del Proyecto */}
          <div className="mb-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-indigo-600" />
              Proyecto Asignado
            </h3>
            <div className="space-y-2">
              <div>
                <span className="text-gray-600">Título: </span>
                <span className="font-medium">{contractData.proyecto.titulo}</span>
              </div>
              <div>
                <span className="text-gray-600">Empresa: </span>
                <span className="font-medium">{contractData.proyecto.empresa}</span>
              </div>
              <div>
                <span className="text-gray-600">Supervisor: </span>
                <span className="font-medium">{contractData.proyecto.supervisor}</span>
              </div>
              <div>
                <span className="text-gray-600">Número de Proyecto: </span>
                <span className="font-medium">{contractData.numeroProyecto}</span>
              </div>
            </div>
          </div>

          {/* Botones de Acción */}
          {contractStatus === "Emitido" && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleConfirmContract}
                disabled={isProcessing}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg"
                size="lg"
              >
                <CheckCircle className="h-5 w-5 mr-2" />
                {isProcessing ? "Procesando..." : "Confirmar Contrato"}
              </Button>

              <Button
                onClick={handleRejectContract}
                disabled={isProcessing}
                variant="destructive"
                className="px-8 py-3 text-lg"
                size="lg"
              >
                <XCircle className="h-5 w-5 mr-2" />
                {isProcessing ? "Procesando..." : "No Confirmar"}
              </Button>
            </div>
          )}

          {contractStatus !== "Emitido" && (
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="text-lg font-medium text-gray-900 mb-2">
                Estado del Contrato: {getStatusBadge(contractStatus)}
              </div>
              <p className="text-gray-600">
                {contractStatus === "Confirmado"
                  ? `Las actividades comenzarán el ${contractData.fechaInicioContrato}`
                  : "El contrato ha sido rechazado"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
