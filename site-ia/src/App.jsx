import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Menu, X, Github, Linkedin, Mail, Calendar, Eye, ArrowRight, Sparkles, Brain, Code, Palette } from 'lucide-react'
import './App.css'

// Importando as imagens
import angelWarrior from './assets/1001104020.jpg'
import prayerFigure from './assets/1001102103.jpg'
import crystalTech from './assets/1001057142.jpg'
import vintagePhoto from './assets/1000980198.jpg'
import eventPhoto from './assets/251947.webp'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)

  const aiCreations = [
    {
      id: 1,
      title: "Anjo Guerreiro",
      description: "Uma criação épica combinando elementos celestiais com armadura dourada, representando a fusão entre o divino e o heroico.",
      image: angelWarrior,
      tags: ["Fantasia", "Épico", "Celestial"],
      prompt: "Anjo guerreiro com armadura dourada, asas majestosas e lua ao fundo"
    },
    {
      id: 2,
      title: "Momento de Oração",
      description: "Uma representação espiritual de conexão divina, com raios de luz atravessando as nuvens em um momento de contemplação.",
      image: prayerFigure,
      tags: ["Espiritual", "Contemplativo", "Divino"],
      prompt: "Figura em oração com raios de luz celestial atravessando nuvens dramáticas"
    },
    {
      id: 3,
      title: "Tecnologia Cristalina",
      description: "Visão futurista da manipulação de dados e energia através de cristais holográficos, representando a evolução da interface humano-computador.",
      image: crystalTech,
      tags: ["Futurista", "Tecnologia", "Holográfico"],
      prompt: "Executivo manipulando cristais holográficos azuis com tecnologia avançada"
    }
  ]

  const blogPosts = [
    {
      id: 1,
      title: "O Futuro da Inteligência Artificial Generativa",
      excerpt: "Explorando como as IAs generativas estão transformando a criação de conteúdo e as possibilidades que se abrem para criadores e desenvolvedores.",
      date: "2024-03-15",
      readTime: "5 min",
      tags: ["IA", "Tecnologia", "Futuro"]
    },
    {
      id: 2,
      title: "Técnicas Avançadas de Prompt Engineering",
      excerpt: "Dicas e estratégias para criar prompts mais eficazes e obter resultados impressionantes com ferramentas de IA generativa.",
      date: "2024-03-10",
      readTime: "7 min",
      tags: ["IA", "Prompts", "Tutorial"]
    },
    {
      id: 3,
      title: "A Ética na Criação com IA",
      excerpt: "Reflexões sobre responsabilidade, autoria e os aspectos éticos envolvidos na criação de conteúdo assistida por inteligência artificial.",
      date: "2024-03-05",
      readTime: "6 min",
      tags: ["Ética", "IA", "Reflexão"]
    }
  ]

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-md z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-purple-400" />
              <span className="text-xl font-bold text-white">IA & Tech</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-white hover:text-purple-400 transition-colors">
                Início
              </button>
              <button onClick={() => scrollToSection('gallery')} className="text-white hover:text-purple-400 transition-colors">
                Galeria IA
              </button>
              <button onClick={() => scrollToSection('blog')} className="text-white hover:text-purple-400 transition-colors">
                Blog Tech
              </button>
              <button onClick={() => scrollToSection('about')} className="text-white hover:text-purple-400 transition-colors">
                Sobre
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-white/10">
              <div className="flex flex-col space-y-4">
                <button onClick={() => scrollToSection('home')} className="text-white hover:text-purple-400 transition-colors text-left">
                  Início
                </button>
                <button onClick={() => scrollToSection('gallery')} className="text-white hover:text-purple-400 transition-colors text-left">
                  Galeria IA
                </button>
                <button onClick={() => scrollToSection('blog')} className="text-white hover:text-purple-400 transition-colors text-left">
                  Blog Tech
                </button>
                <button onClick={() => scrollToSection('about')} className="text-white hover:text-purple-400 transition-colors text-left">
                  Sobre
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-20">
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-4 text-purple-400">
                <Brain className="h-12 w-12" />
                <Code className="h-12 w-12" />
                <Palette className="h-12 w-12" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Criações com
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"> IA</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Explorando as fronteiras da criatividade digital através da inteligência artificial e compartilhando insights sobre tecnologia
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => scrollToSection('gallery')} 
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 text-lg"
              >
                Ver Galeria <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                onClick={() => scrollToSection('blog')} 
                variant="outline" 
                className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-3 text-lg"
              >
                Ler Blog
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Galeria de Criações IA
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Uma coleção das minhas experimentações com inteligência artificial generativa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aiCreations.map((creation) => (
              <Card key={creation.id} className="bg-black/40 border-white/10 hover:border-purple-400/50 transition-all duration-300 group cursor-pointer">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={creation.image} 
                    alt={creation.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    onClick={() => setSelectedImage(creation)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <Button 
                      variant="ghost" 
                      className="text-white m-4"
                      onClick={() => setSelectedImage(creation)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Ver Detalhes
                    </Button>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-white">{creation.title}</CardTitle>
                  <CardDescription className="text-gray-300">
                    {creation.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {creation.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-purple-600/20 text-purple-300">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Blog de Tecnologia
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Reflexões, tutoriais e insights sobre o mundo da tecnologia e inteligência artificial
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="bg-black/40 border-white/10 hover:border-purple-400/50 transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(post.date).toLocaleDateString('pt-BR')}
                    </div>
                    <span>{post.readTime}</span>
                  </div>
                  <CardTitle className="text-white group-hover:text-purple-400 transition-colors">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-blue-600/20 text-blue-300">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="ghost" className="text-purple-400 hover:text-purple-300 p-0">
                    Ler mais <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Sobre
          </h2>
          <div className="bg-black/40 border border-white/10 rounded-lg p-8">
            <p className="text-lg text-gray-300 mb-6">
              Bem-vindo ao meu espaço digital! Sou um entusiasta da tecnologia e da inteligência artificial, 
              sempre explorando as possibilidades criativas que essas ferramentas oferecem.
            </p>
            <p className="text-lg text-gray-300 mb-6">
              Aqui você encontrará minhas experimentações com IA generativa, desde criações artísticas 
              até reflexões sobre o impacto da tecnologia em nossas vidas. Cada imagem conta uma história, 
              cada post compartilha uma descoberta.
            </p>
            <p className="text-lg text-gray-300 mb-8">
              Acredito que a tecnologia deve ser uma ferramenta de expressão e criatividade, 
              e é isso que busco demonstrar através do meu trabalho.
            </p>
            
            <div className="flex justify-center space-x-6">
              <Button variant="outline" className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white">
                <Github className="h-5 w-5 mr-2" />
                GitHub
              </Button>
              <Button variant="outline" className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white">
                <Linkedin className="h-5 w-5 mr-2" />
                LinkedIn
              </Button>
              <Button variant="outline" className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white">
                <Mail className="h-5 w-5 mr-2" />
                Contato
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 Criações IA & Tecnologia. Feito com ❤️ e inteligência artificial.
          </p>
        </div>
      </footer>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <div className="bg-black/90 border border-white/20 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-white">{selectedImage.title}</h3>
                <Button variant="ghost" onClick={() => setSelectedImage(null)} className="text-white">
                  <X className="h-6 w-6" />
                </Button>
              </div>
              <img 
                src={selectedImage.image} 
                alt={selectedImage.title}
                className="w-full h-auto rounded-lg mb-4"
              />
              <p className="text-gray-300 mb-4">{selectedImage.description}</p>
              <div className="bg-gray-800/50 rounded-lg p-4 mb-4">
                <h4 className="text-white font-semibold mb-2">Prompt utilizado:</h4>
                <p className="text-gray-300 italic">"{selectedImage.prompt}"</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedImage.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="bg-purple-600/20 text-purple-300">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

