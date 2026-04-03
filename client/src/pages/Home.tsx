import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Shield,
  Camera,
  Wrench,
  AlertCircle,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";

/**
 * Design: Profissionalismo Dinâmico com Gradientes
 * Paleta: Azul marinho (#0f172a), Gradiente azul-roxo, Ciano (#06b6d4)
 * Tipografia: Montserrat (títulos) + Lato (corpo)
 * Animações: Transições fluidas e movimento sutil
 */

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <Camera className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              Segurança em Foco
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#inicio" className="text-gray-700 hover:text-blue-600 transition">
              Início
            </a>
            <a href="#sobre" className="text-gray-700 hover:text-blue-600 transition">
              Sobre a ISK
            </a>
            <a href="#servicos" className="text-gray-700 hover:text-blue-600 transition">
              Serviços
            </a>
            <a href="#trabalhos" className="text-gray-700 hover:text-blue-600 transition">
              Trabalhos Conhecidos
            </a>
            <a href="#contato" className="text-gray-700 hover:text-blue-600 transition">
              Contato
            </a>
          </nav>

          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
            Área do Cliente
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 opacity-60"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full blur-3xl opacity-20"></div>

        <div className="container relative grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Focamos em oferecer profissionalismo e competência!
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              A ISK Confiabilidade oferece ao cliente um atendimento diferenciado e específico para cada segmento de negócio, sempre estruturado sobre os pilares que sustentam a ISK: confiança, credibilidade e ética.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg">
                Saiba Mais
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310419663028662665/E3px64pZsnaEUbTEpUXJmk/hero-security-cameras-VTmmt7Z22LUK9G9UnATS5M.webp"
              alt="Instalação de câmera de segurança"
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section id="sobre" className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Confiança",
                description:
                  "Sobre os estruturamos todas as nossas ações. Honestidade é a base da qualidade.",
              },
              {
                icon: CheckCircle2,
                title: "Credibilidade",
                description:
                  "Uma qualidade que se conquista com um trabalho de excelência e com atendimento diferenciado ao cliente.",
              },
              {
                icon: AlertCircle,
                title: "Ética",
                description:
                  "Um pilar fundamental baseado nos valores que norteiam as ações de todos que trabalham na empresa.",
              },
            ].map((value, idx) => (
              <Card
                key={idx}
                className="p-8 border-0 bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-4px]"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mb-6">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Serviços
            </h2>
            <p className="text-lg text-gray-600">
              Conheça nosso portfólio de serviços
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Camera,
                title: "Instalação de Câmeras",
                description:
                  "Instalação profissional de sistemas de vigilância de alta qualidade com tecnologia de ponta.",
              },
              {
                icon: Wrench,
                title: "Manutenção Preventiva",
                description:
                  "Serviços de manutenção regular para garantir o funcionamento perfeito de seus equipamentos.",
              },
              {
                icon: Shield,
                title: "Monitoramento 24/7",
                description:
                  "Serviço de monitoramento contínuo com resposta rápida a qualquer incidente.",
              },
              {
                icon: AlertCircle,
                title: "Consultoria em Segurança",
                description:
                  "Análise completa de suas necessidades e recomendações personalizadas.",
              },
              {
                icon: CheckCircle2,
                title: "Suporte Técnico",
                description:
                  "Suporte especializado disponível para resolver qualquer problema rapidamente.",
              },
              {
                icon: Phone,
                title: "Atendimento ao Cliente",
                description:
                  "Equipe dedicada pronta para atender suas dúvidas e solicitações.",
              },
            ].map((service, idx) => (
              <Card
                key={idx}
                className="p-8 border-0 bg-gradient-to-br from-gray-50 to-white shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {service.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400 rounded-full blur-3xl"></div>
        </div>

        <div className="container relative grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Fale conosco
              </h2>
              <p className="text-lg text-blue-100">
                Nos envie uma mensagem preenchendo o formulário, entraremos em contato o mais rápido possível!
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-cyan-400 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-blue-900" />
                </div>
                <div>
                  <p className="text-sm text-blue-200">Se preferir, tire suas dúvidas através do telefone:</p>
                  <p className="text-3xl font-bold text-white mt-2">
                    (47) 3084-5500
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Seu nome*
                </label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  placeholder="Seu nome completo"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Seu e-mail*
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    placeholder="seu@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Seu telefone*
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    placeholder="(47) 9999-9999"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Mensagem
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 resize-none"
                  placeholder="Sua mensagem aqui..."
                  rows={5}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-500 hover:to-blue-500 text-blue-900 font-bold py-3 rounded-lg transition-all duration-300"
              >
                Enviar
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <Camera className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-white">
                  Segurança em Foco
                </span>
              </div>
              <p className="text-sm text-gray-400">
                Especializada em instalação e manutenção de câmeras de segurança com excelência e confiabilidade.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Contato</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>(47) 3084-5500</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>contato@segurancaemfoco.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Santa Catarina, Brasil</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Sobre Nós
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Serviços
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Contato
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Política de Privacidade
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>
              © 2026 Segurança em Foco. Todos os direitos reservados. | Desenvolvido com
              <span className="text-red-500 mx-1">❤️</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
