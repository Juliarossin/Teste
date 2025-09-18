import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line
} from "recharts";
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Eye,
  Shield,
  AlertTriangle,
  CheckCircle,
  Camera,
  Users,
  Clock,
  Zap,
  Brain,
  Cpu,
  Target,
  Network,
  Database,
  Layers,
  BarChart3
} from "lucide-react";

export default function Dashboard() {
  const [periodo, setPeriodo] = useState("7dias");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  // Dados de reconhecimento facial baseados no período
  const reconhecimentosPorHora = useMemo(() => {
    if (periodo === "24h") {
      return new Array(24).fill(0).map((_, i) => ({
        hora: `${String(i).padStart(2, "0")}:00`,
        deteccoes: Math.floor(Math.abs(Math.sin(i / 3)) * 45 + 12),
        precisao: Math.floor(Math.random() * 5 + 95),
        falsoPositivo: Math.floor(Math.random() * 3)
      }));
    } else if (periodo === "7dias") {
      return ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((dia, i) => ({
        hora: dia,
        deteccoes: Math.floor(Math.abs(Math.sin(i / 2)) * 320 + 180),
        precisao: Math.floor(Math.random() * 3 + 96),
        falsoPositivo: Math.floor(Math.random() * 15 + 5)
      }));
    } else {
      return new Array(30).fill(0).map((_, i) => ({
        hora: `${i + 1}`,
        deteccoes: Math.floor(Math.abs(Math.sin(i / 7)) * 450 + 200),
        precisao: Math.floor(Math.random() * 4 + 95),
        falsoPositivo: Math.floor(Math.random() * 25 + 10)
      }));
    }
  }, [periodo]);

  // Análise de confiança dos modelos baseada no período
  const analiseConfianca = useMemo(() => {
    if (periodo === "24h") {
      return new Array(24).fill(0).map((_, i) => ({
        hora: `${String(i).padStart(2, "0")}h`,
        yolov8: Math.floor(Math.random() * 3 + 97),
        facenet: Math.floor(Math.random() * 2 + 98),
        deepsort: Math.floor(Math.random() * 4 + 94),
        emotion: Math.floor(Math.random() * 8 + 88)
      }));
    } else if (periodo === "7dias") {
      return ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((dia) => ({
        dia: dia,
        yolov8: Math.floor(Math.random() * 3 + 97),
        facenet: Math.floor(Math.random() * 2 + 98),
        deepsort: Math.floor(Math.random() * 4 + 94),
        emotion: Math.floor(Math.random() * 8 + 88)
      }));
    } else {
      return new Array(30).fill(0).map((_, i) => ({
        dia: `${i + 1}`,
        yolov8: Math.floor(Math.random() * 3 + 97),
        facenet: Math.floor(Math.random() * 2 + 98),
        deepsort: Math.floor(Math.random() * 4 + 94),
        emotion: Math.floor(Math.random() * 8 + 88)
      }));
    }
  }, [periodo]);

  const estatisticasIA = [
    {
      titulo: "Processamento Neural/Min",
      valor: "847",
      mudanca: "+23.7%",
      positivo: true,
      icone: Brain,
      cor: "from-blue-500 to-purple-600",
      descricao: "Inferências por minuto"
    },
    {
      titulo: "Accuracy Média Global",
      valor: "98.2%",
      mudanca: "+1.8%",
      positivo: true,
      icone: Target,
      cor: "from-green-500 to-emerald-600",
      descricao: "Precisão dos modelos"
    },
    {
      titulo: "Alertas de Segurança",
      valor: "12",
      mudanca: "-8",
      positivo: true,
      icone: Shield,
      cor: "from-red-500 to-rose-600",
      descricao: "Detecções de ameaças"
    },
    {
      titulo: "GPU Utilization",
      valor: "84%",
      mudanca: "+12%",
      positivo: true,
      icone: Cpu,
      cor: "from-orange-500 to-yellow-600",
      descricao: "Uso do cluster neural"
    }
  ];

  // Dados de performance dos modelos
  const performanceModelos = [
    { nome: "YOLOv8", accuracy: 98.7, latencia: 0.23, memoria: 8.2 },
    { nome: "FaceNet", accuracy: 99.1, latencia: 0.18, memoria: 4.1 },
    { nome: "DeepSORT", accuracy: 96.3, latencia: 0.31, memoria: 3.7 },
    { nome: "Emotion AI", accuracy: 94.8, latencia: 0.45, memoria: 2.8 }
  ];

  // Distribuição de detecções
  const distribuicaoDeteccoes = [
    { nome: "Faces Autorizadas", valor: 2847, cor: "#10b981" },
    { nome: "Visitantes", valor: 342, cor: "#3b82f6" },
    { nome: "Desconhecidos", valor: 156, cor: "#f59e0b" },
    { nome: "Bloqueados", valor: 23, cor: "#ef4444" }
  ];

  // Métricas de segurança em tempo real
  const metricsSeguranca = [
    { tipo: "Acesso Autorizado", quantidade: 156, status: "normal", cor: "bg-green-100 text-green-700" },
    { tipo: "Tentativa de Invasão", quantidade: 3, status: "alerta", cor: "bg-red-100 text-red-700" },
    { tipo: "Pessoa Não Identificada", quantidade: 12, status: "atencao", cor: "bg-yellow-100 text-yellow-700" },
    { tipo: "Comportamento Suspeito", quantidade: 7, status: "alerta", cor: "bg-orange-100 text-orange-700" }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 text-ai">Carregando análises neurais...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100">
      
      {/* Header FaceRec Analytics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="backdrop-blur-md bg-white/80 border border-slate-200/60 rounded-2xl p-8 shadow-xl shadow-slate-900/5 mb-8"
      >
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative p-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg neural-network">
              <BarChart3 className="size-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2 heading-ai bg-gradient-to-r from-indigo-700 via-purple-700 to-blue-800 bg-clip-text text-transparent">
                FaceRec Analytics Dashboard
              </h1>
              <p className="text-lg text-ai text-slate-600">
                Análises Avançadas de Inteligência Artificial e Machine Learning
              </p>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-sm mono-ai text-blue-600">
                  ANÁLISE EM TEMPO REAL • DEEP LEARNING ATIVO
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {["24h", "7dias", "30dias"].map((periodo_opt) => (
              <button
                key={periodo_opt}
                onClick={() => setPeriodo(periodo_opt)}
                className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  periodo === periodo_opt
                    ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25"
                    : "bg-transparent text-slate-700 hover:bg-indigo-50 hover:text-indigo-600"
                }`}
              >
                {periodo_opt === "24h" ? "24 Horas" : periodo_opt === "7dias" ? "7 Dias" : "30 Dias"}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Análise de Confiança dos Modelos */}
      <div className="mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="backdrop-blur-md bg-white/80 border border-slate-200/60 rounded-2xl p-8 shadow-xl"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl">
                <BarChart3 size={20} className="text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 heading-ai">Análise de Confiança Neural</h3>
                <p className="text-slate-600 text-sm text-ai">Accuracy dos modelos por {periodo === "24h" ? "hora" : periodo === "7dias" ? "dia" : "dia do mês"}</p>
              </div>
            </div>
          </div>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={analiseConfianca}
                margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis 
                  dataKey={periodo === "24h" ? "hora" : "dia"} 
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  tickMargin={10}
                />
                <YAxis 
                  domain={[85, 100]}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  allowDecimals={false}
                />
                <Tooltip
                  cursor={{ stroke: "#6366f1", strokeWidth: 2 }}
                  contentStyle={{
                    borderRadius: 16,
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    backdropFilter: "blur(16px)"
                  }}
                  formatter={(value, name) => [`${value}%`, name]}
                />
                <Line type="monotone" dataKey="yolov8" stroke="#6366f1" strokeWidth={3} name="YOLOv8" />
                <Line type="monotone" dataKey="facenet" stroke="#10b981" strokeWidth={3} name="FaceNet" />
                <Line type="monotone" dataKey="deepsort" stroke="#f59e0b" strokeWidth={3} name="DeepSORT" />
                <Line type="monotone" dataKey="emotion" stroke="#ef4444" strokeWidth={3} name="Emotion AI" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <div className="h-8" />
    </div>
  );
}
