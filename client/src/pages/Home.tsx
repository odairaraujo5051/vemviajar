import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MapPin, Heart, Search, ChevronRight, Mail } from "lucide-react";
import { useState } from "react";

/**
 * Design Philosophy: Minimalismo Contemporâneo com Foco em Fotografia
 * - Espaço negativo generoso para destacar imagens
 * - Tipografia limpa (Playfair Display + Inter)
 * - Navegação intuitiva e desapegada
 * - Foco total na experiência do usuário
 */

const destinations = [
  {
    id: 1,
    name: "Balneário Camboriú",
    state: "Santa Catarina",
    price: 2200,
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310419663031929055/SFTfdLoFwttGKzLZ7irUxH/balneario-camboriu-U5G9VFNb2iPYkxaqtqH7nB.webp",
    description: "Praia moderna com infraestrutura completa e vida noturna vibrante",
    highlight: "Melhor para: Famílias e vida noturna",
  },
  {
    id: 2,
    name: "Ilhéus",
    state: "Bahia",
    price: 3500,
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310419663031929055/SFTfdLoFwttGKzLZ7irUxH/ilheus-bahia-3nMQMwa9jqG9iUMz4hv7BR.webp",
    description: "Paraíso tropical com natureza exuberante e praias selvagens",
    highlight: "Melhor para: Natureza e aventura",
  },
  {
    id: 3,
    name: "Maceió",
    state: "Alagoas",
    price: 4500,
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310419663031929055/SFTfdLoFwttGKzLZ7irUxH/maceio-alagoas-NYzzoEaqkirmF3uJrGPyNz.webp",
    description: "Lagoas cristalinas e piscinas naturais em cenário paradisíaco",
    highlight: "Melhor para: Piscinas naturais",
  },
  {
    id: 4,
    name: "Caldas Novas",
    state: "Goiás",
    price: 6000,
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310419663031929055/SFTfdLoFwttGKzLZ7irUxH/caldas-novas-gYVMzTeXdeCENeD3gyTLgD.webp",
    description: "Resort de águas termais com conforto e relaxamento total",
    highlight: "Melhor para: Relaxamento e bem-estar",
  },
];

export default function Home() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [email, setEmail] = useState("");

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Obrigado por se inscrever! Confirmação enviada para ${email}`);
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <img src="https://d2xsxph8kpxj0f.cloudfront.net/310419663031929055/SFTfdLoFwttGKzLZ7irUxH/vemviajar-logo-eFr4sCGW5Swsr6PDZXMEA2.webp" alt="VemViajar" className="w-8 h-8" />
            <h1 className="text-2xl font-bold text-foreground">VemViajar</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-foreground hover:text-primary transition-colors">
              Início
            </a>
            <a href="#destinos" className="text-foreground hover:text-primary transition-colors">
              Destinos
            </a>
            <a href="#contato" className="text-foreground hover:text-primary transition-colors">
              Contato
            </a>
          </nav>
          <Button variant="default" className="hidden md:inline-flex">
            Reservar Agora
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${destinations[0].image}')`,
          }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 max-w-4xl leading-tight">
            Explore os Melhores Destinos do Brasil
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl">
            Viagens inesquecíveis com conforto, segurança e os melhores preços
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
            Descobrir Destinos <ChevronRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-12 md:py-16 bg-secondary/50">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-8">Busque seu próximo destino</h3>
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Buscar destino..."
                className="flex-1"
              />
              <Button className="bg-primary hover:bg-primary/90">
                <Search className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section id="destinos" className="py-20 md:py-28">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Nossos Destaques
            </h2>
            <div className="w-16 h-1 bg-primary" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((dest, idx) => (
              <div
                key={dest.id}
                className="group cursor-pointer animate-in fade-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden bg-muted">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <button
                      onClick={() => toggleFavorite(dest.id)}
                      className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-primary hover:text-white transition-all duration-300 z-10"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          favorites.includes(dest.id)
                            ? "fill-current text-red-500"
                            : "text-foreground"
                        }`}
                      />
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                      <p className="text-white text-sm font-medium">{dest.highlight}</p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-foreground">{dest.name}</h3>
                        <div className="flex items-center gap-1 text-muted-foreground text-sm mt-1">
                          <MapPin className="w-4 h-4" />
                          {dest.state}
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">{dest.description}</p>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground">A partir de</p>
                        <p className="text-2xl font-bold text-primary">
                          R$ {dest.price.toLocaleString("pt-BR")}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-primary text-primary hover:bg-primary hover:text-white"
                      >
                        Ver Mais
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-center">
            Por que escolher a VemViajar?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "✈️",
                title: "Melhores Preços",
                description: "Oferecemos as tarifas mais competitivas do mercado com pacotes personalizados",
              },
              {
                icon: "🛡️",
                title: "Segurança Garantida",
                description: "Todos os nossos pacotes incluem seguro viagem e atendimento 24/7",
              },
              {
                icon: "⭐",
                title: "Experiências Únicas",
                description: "Destinos cuidadosamente selecionados para criar memórias inesquecíveis",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="text-center p-8 rounded-lg bg-white shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="contato" className="py-20 md:py-28 bg-primary text-white">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Fique por dentro das melhores ofertas
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Assine nossa newsletter e receba promoções exclusivas direto no seu email
            </p>

            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Seu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
              />
              <Button
                type="submit"
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90"
              >
                <Mail className="w-5 h-5 mr-2" />
                Inscrever
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <img src="https://d2xsxph8kpxj0f.cloudfront.net/310419663031929055/SFTfdLoFwttGKzLZ7irUxH/vemviajar-logo-eFr4sCGW5Swsr6PDZXMEA2.webp" alt="VemViajar" className="w-5 h-5" />
                VemViajar
              </h4>
              <p className="text-white/70 text-sm">
                Sua agência de viagens de confiança desde 2026
              </p>
            </div>
            <div>
              <h5 className="font-bold mb-4">Destinos</h5>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Praias</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Resorts</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Natureza</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4">Empresa</h5>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Sobre nós</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4">Contato</h5>
                <p className="text-sm text-white/70">
                Email: OCLIDESFIGUERO@GMAIL.COM<br />
                Tel: (61) 8207-3661<br />
                CNPJ: 50.445.346/0001-71
              </p>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center text-sm text-white/60">
            <p>&copy; 2026 VemViajar. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
