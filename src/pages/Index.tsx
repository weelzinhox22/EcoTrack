import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  Home, BarChart3, Trophy, ShoppingCart, Bot, User, 
  Volume2, Sparkles, Leaf, Target, Award, 
  TrendingUp, Zap, Recycle, Car, Apple
} from 'lucide-react';

// Types
interface ImpactData {
  name: string;
  value: number;
  color: string;
}

interface AnalysisData {
  name: string;
  score: number;
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  points: number;
}

interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const EcoTrack: React.FC = () => {
  // State management
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoading, setIsLoading] = useState({
    tip: false,
    challenge: false,
    product: false,
    chat: false
  });
  
  const [geminiTip, setGeminiTip] = useState(
    "Vimos que usou o carro hoje. Que tal usar transporte público amanhã e economizar até 3kg de CO₂?"
  );
  
  const [challenges, setChallenges] = useState<Challenge[]>([
    {
      id: '1',
      title: 'Semana Sem Carne',
      description: 'Tente uma dieta vegetariana por 7 dias e veja o impacto positivo.',
      difficulty: 'Médio',
      points: 150
    },
    {
      id: '2',
      title: '5 Dias de Bike',
      description: 'Troque o carro pela bicicleta ou caminhada em trajetos curtos.',
      difficulty: 'Fácil',
      points: 100
    }
  ]);
  
  const [productInput, setProductInput] = useState('');
  const [productSuggestion, setProductSuggestion] = useState<string | null>(null);
  
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: 'Olá! Sou o seu assistente ecológico. O que gostaria de saber sobre sustentabilidade?',
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  
  const [analysisFilter, setAnalysisFilter] = useState<'semana' | 'mes' | 'ano'>('semana');

  // Data
  const impactData: ImpactData[] = [
    { name: 'Consumo', value: 35, color: 'hsl(var(--warning))' },
    { name: 'Transporte', value: 40, color: 'hsl(var(--destructive))' },
    { name: 'Casa', value: 10, color: 'hsl(var(--accent))' },
    { name: 'Alimentação', value: 15, color: 'hsl(var(--success))' }
  ];

  const analysisData = {
    semana: [
      { name: 'Seg', score: 820 },
      { name: 'Ter', score: 835 },
      { name: 'Qua', score: 830 },
      { name: 'Qui', score: 855 },
      { name: 'Sex', score: 845 },
      { name: 'Sáb', score: 860 },
      { name: 'Dom', score: 850 }
    ],
    mes: [
      { name: 'Sem 1', score: 780 },
      { name: 'Sem 2', score: 810 },
      { name: 'Sem 3', score: 835 },
      { name: 'Sem 4', score: 850 }
    ],
    ano: [
      { name: 'Jan', score: 650 },
      { name: 'Fev', score: 680 },
      { name: 'Mar', score: 710 },
      { name: 'Abr', score: 750 },
      { name: 'Mai', score: 790 },
      { name: 'Jun', score: 850 }
    ]
  };

  // Simulated API functions
  const generateGeminiContent = async (prompt: string): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    const responses = [
      "Use garrafas reutilizáveis para reduzir 156kg de plástico por ano.",
      "Desconecte aparelhos em standby e economize até 10% na conta de luz.",
      "Prefira escadas ao elevador: exercita-se e poupa energia!",
      "Compre produtos locais e reduza a pegada de transporte em 40%.",
      "Use papel dos dois lados e ajude a preservar 1 árvore por mês."
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const generateTip = async () => {
    setIsLoading(prev => ({ ...prev, tip: true }));
    try {
      const newTip = await generateGeminiContent("Gere uma dica de sustentabilidade");
      setGeminiTip(newTip);
    } catch (error) {
      console.error('Erro ao gerar dica:', error);
    } finally {
      setIsLoading(prev => ({ ...prev, tip: false }));
    }
  };

  const generateChallenge = async () => {
    setIsLoading(prev => ({ ...prev, challenge: true }));
    try {
      const challengeTitles = [
        "Desafio Zero Plástico",
        "Semana da Energia",
        "Transporte Verde",
        "Alimentação Consciente",
        "Reciclagem Total"
      ];
      const descriptions = [
        "Evite produtos com embalagem plástica por uma semana.",
        "Reduza o consumo de energia em casa por 7 dias.",
        "Use apenas transporte sustentável esta semana.",
        "Experimente refeições 100% vegetais por 5 dias.",
        "Recicle todos os resíduos corretamente por 10 dias."
      ];
      
      const randomIndex = Math.floor(Math.random() * challengeTitles.length);
      const newChallenge: Challenge = {
        id: Date.now().toString(),
        title: challengeTitles[randomIndex],
        description: descriptions[randomIndex],
        difficulty: ['Fácil', 'Médio', 'Difícil'][Math.floor(Math.random() * 3)] as Challenge['difficulty'],
        points: Math.floor(Math.random() * 200) + 50
      };
      
      setChallenges(prev => [...prev, newChallenge]);
    } catch (error) {
      console.error('Erro ao gerar desafio:', error);
    } finally {
      setIsLoading(prev => ({ ...prev, challenge: false }));
    }
  };

  const suggestProduct = async () => {
    if (!productInput.trim()) return;
    
    setIsLoading(prev => ({ ...prev, product: true }));
    try {
      const suggestions = {
        "shampoo": "Shampoo sólido em barra - reduz 95% da embalagem plástica.",
        "sabão": "Sabão de coco natural - biodegradável e sem químicos tóxicos.",
        "detergente": "Detergente concentrado em refil - menos transporte e embalagem.",
        "pasta": "Pasta de dente em tabletes - zero desperdício e natural.",
        "papel": "Papel reciclado certificado - preserva florestas nativas."
      };
      
      const suggestion = suggestions[productInput.toLowerCase() as keyof typeof suggestions] || 
        `Procure por alternativas sustentáveis para ${productInput} - produtos com certificação ecológica ou embalagem reduzida.`;
      
      setProductSuggestion(suggestion);
    } catch (error) {
      console.error('Erro ao sugerir produto:', error);
    } finally {
      setIsLoading(prev => ({ ...prev, product: false }));
    }
  };

  const sendChatMessage = async () => {
    if (!chatInput.trim()) return;
    
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: chatInput,
      isUser: true,
      timestamp: new Date()
    };
    
    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setIsLoading(prev => ({ ...prev, chat: true }));
    
    try {
      const response = await generateGeminiContent(chatInput);
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: response,
        isUser: false,
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Erro no chat:', error);
    } finally {
      setIsLoading(prev => ({ ...prev, chat: false }));
    }
  };

  const playTTS = async () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(geminiTip);
      utterance.lang = 'pt-BR';
      utterance.rate = 0.9;
      speechSynthesis.speak(utterance);
    }
  };

  // Page configurations
  const pages = {
    home: { title: 'Painel Principal', subtitle: 'Sua visão geral de sustentabilidade.' },
    analise: { title: 'Análise de Impacto', subtitle: 'Explore seus dados e progresso.' },
    desafios: { title: 'Desafios', subtitle: 'Gamifique sua jornada sustentável.' },
    mercado: { title: 'Mercado Sustentável', subtitle: 'Apoie negócios com propósito.' },
    assistente: { title: 'Assistente Ecológico', subtitle: 'Converse com a nossa IA sobre sustentabilidade.' },
    perfil: { title: 'Meu Perfil', subtitle: 'Gerencie sua conta e conquistas.' }
  };

  // Animation variants
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  const cardVariants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    hover: { scale: 1.02, transition: { duration: 0.2 } }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  // Custom components
  const MetricCard: React.FC<{ title: string; value: string; subtitle: string; icon: React.ReactNode; trend?: string }> = 
    ({ title, value, subtitle, icon, trend }) => (
    <motion.div variants={cardVariants} whileHover="hover">
      <Card className="card-metric">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">{title}</p>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-bold text-foreground">{value}</span>
                {trend && (
                  <Badge variant="secondary" className="text-xs">
                    {trend}
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{subtitle}</p>
            </div>
            <div className="text-primary/80">
              {icon}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const ChallengeCard: React.FC<{ challenge: Challenge }> = ({ challenge }) => {
    const getDifficultyColor = (difficulty: Challenge['difficulty']) => {
      switch (difficulty) {
        case 'Fácil': return 'bg-success/10 text-success border-success/20';
        case 'Médio': return 'bg-warning/10 text-warning border-warning/20';
        case 'Difícil': return 'bg-destructive/10 text-destructive border-destructive/20';
      }
    };

    return (
      <motion.div
        variants={cardVariants}
        initial="initial"
        animate="animate"
        whileHover="hover"
      >
        <Card className="card-eco">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <h3 className="font-semibold text-foreground">{challenge.title}</h3>
                <Badge className={getDifficultyColor(challenge.difficulty)}>
                  {challenge.difficulty}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{challenge.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <Zap className="h-4 w-4 text-warning" />
                  <span className="text-sm font-medium">{challenge.points} pts</span>
                </div>
                <Button className="btn-eco">
                  Aceitar Desafio
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  const ChatBubble: React.FC<{ message: ChatMessage }> = ({ message }) => (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`max-w-[80%] p-4 rounded-2xl ${
        message.isUser 
          ? 'bg-primary text-primary-foreground' 
          : 'glass-container text-foreground'
      }`}>
        <p className="text-sm">{message.text}</p>
      </div>
    </motion.div>
  );

  // Main render
  return (
    <div className="max-w-md mx-auto min-h-screen bg-background shadow-2xl flex flex-col">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 border-b border-border/50 sticky top-0 glass-container z-10"
      >
        <h1 className="text-xl font-bold text-foreground font-jakarta">
          {pages[currentPage as keyof typeof pages].title}
        </h1>
        <p className="text-sm text-muted-foreground">
          {pages[currentPage as keyof typeof pages].subtitle}
        </p>
      </motion.header>

      {/* Main Content */}
      <main className="flex-grow p-6 overflow-y-auto pb-24 space-y-8">
        <AnimatePresence mode="wait">
          {/* Dashboard Page */}
          {currentPage === 'home' && (
            <motion.div
              key="home"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-8"
            >
              {/* Score Section */}
              <motion.div variants={staggerContainer} initial="initial" animate="animate" className="text-center space-y-6">
                <motion.div variants={cardVariants} className="space-y-2">
                  <p className="text-muted-foreground font-medium">Sua Pontuação Eco este mês</p>
                  <div className="flex items-baseline justify-center space-x-2">
                    <span className="text-6xl font-bold text-primary font-jakarta">850</span>
                    <span className="text-2xl text-muted-foreground">/1000</span>
                  </div>
                </motion.div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <MetricCard
                    title="Meta Mensal"
                    value="75%"
                    subtitle="Reduzir 5% da pegada"
                    icon={<Target className="h-8 w-8" />}
                    trend="+12%"
                  />
                  <MetricCard
                    title="CO₂ Poupado"
                    value="1.2t"
                    subtitle="Este mês"
                    icon={<Leaf className="h-8 w-8" />}
                    trend="↑ 23%"
                  />
                </div>
              </motion.div>

              {/* Impact Chart */}
              <motion.div variants={cardVariants}>
                <Card className="card-eco">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BarChart3 className="h-5 w-5 text-primary" />
                      <span>Seu Impacto por Categoria</span>
                    </CardTitle>
                    <CardDescription>
                      Veja onde suas ações diárias têm o maior impacto.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={impactData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {impactData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => [`${value}%`, 'Impacto']} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                      {impactData.map((item, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="text-sm text-muted-foreground">{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Daily Tip */}
              <motion.div variants={cardVariants}>
                <Card className="glass-container">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Sparkles className="h-5 w-5 text-primary" />
                      <span>Dica do Dia</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start space-x-4">
                      <div className="text-3xl animate-pulse-glow">💡</div>
                      <p className="text-sm text-foreground flex-1">{geminiTip}</p>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={playTTS}
                        className="shrink-0"
                      >
                        <Volume2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button 
                      onClick={generateTip}
                      disabled={isLoading.tip}
                      className="w-full btn-eco"
                    >
                      {isLoading.tip ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="mr-2"
                        >
                          <Sparkles className="h-4 w-4" />
                        </motion.div>
                      ) : (
                        <Sparkles className="h-4 w-4 mr-2" />
                      )}
                      {isLoading.tip ? 'A gerar...' : 'Gerar Nova Dica'}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Progress Bar */}
              <motion.div variants={cardVariants}>
                <Card className="card-eco">
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-foreground">Meta Mensal</h3>
                        <span className="text-sm text-muted-foreground">75%</span>
                      </div>
                      <Progress value={75} className="h-3" />
                      <p className="text-xs text-muted-foreground text-right">
                        75% para reduzir sua pegada em 5%
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          )}

          {/* Analysis Page */}
          {currentPage === 'analise' && (
            <motion.div
              key="analise"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-8"
            >
              <motion.div variants={cardVariants}>
                <Card className="card-eco">
                  <CardHeader>
                    <CardTitle>Evolução da Pontuação Eco</CardTitle>
                    <CardDescription>
                      Acompanhe a evolução da sua pontuação e entenda como suas escolhas impactam seu resultado.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {/* Filter Tabs */}
                    <Tabs value={analysisFilter} onValueChange={(value) => setAnalysisFilter(value as typeof analysisFilter)}>
                      <TabsList className="segment-control w-full">
                        <TabsTrigger value="semana" className="segment-inactive data-[state=active]:segment-active">
                          Semana
                        </TabsTrigger>
                        <TabsTrigger value="mes" className="segment-inactive data-[state=active]:segment-active">
                          Mês
                        </TabsTrigger>
                        <TabsTrigger value="ano" className="segment-inactive data-[state=active]:segment-active">
                          Ano
                        </TabsTrigger>
                      </TabsList>
                      <TabsContent value={analysisFilter} className="mt-6">
                        <div className="h-80">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={analysisData[analysisFilter]}>
                              <XAxis 
                                dataKey="name" 
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                              />
                              <YAxis 
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                              />
                              <Tooltip 
                                contentStyle={{
                                  backgroundColor: 'hsl(var(--card))',
                                  border: '1px solid hsl(var(--border))',
                                  borderRadius: '12px',
                                  boxShadow: 'var(--shadow-card)'
                                }}
                              />
                              <Line
                                type="monotone"
                                dataKey="score"
                                stroke="hsl(var(--primary))"
                                strokeWidth={3}
                                dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 6 }}
                                activeDot={{ r: 8, stroke: 'hsl(var(--primary))', strokeWidth: 2 }}
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Recent Transactions */}
              <motion.div variants={cardVariants}>
                <Card className="card-eco">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      <span>Últimas Transações de Impacto</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 glass-container">
                        <div className="flex items-center space-x-3">
                          <Car className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium">Posto Shell</p>
                            <p className="text-xs text-muted-foreground">Transporte</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant="destructive">Alto</Badge>
                          <p className="text-xs text-muted-foreground mt-1">R$ 150,00</p>
                        </div>
                      </div>
                      <div className="flex justify-between items-center p-4 glass-container">
                        <div className="flex items-center space-x-3">
                          <Apple className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium">Supermercado Pão de Açúcar</p>
                            <p className="text-xs text-muted-foreground">Alimentação</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-warning/10 text-warning border-warning/20">Médio</Badge>
                          <p className="text-xs text-muted-foreground mt-1">R$ 280,00</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          )}

          {/* Challenges Page */}
          {currentPage === 'desafios' && (
            <motion.div
              key="desafios"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-8"
            >
              <p className="text-muted-foreground">
                Participe de desafios para ganhar pontos, conquistar medalhas e, o mais importante, 
                reduzir seu impacto ambiental de forma divertida e guiada.
              </p>

              {/* New Challenges */}
              <motion.div variants={staggerContainer} initial="initial" animate="animate">
                <h3 className="font-semibold mb-6 text-foreground flex items-center space-x-2">
                  <Trophy className="h-5 w-5 text-primary" />
                  <span>Novos Desafios</span>
                </h3>
                <div className="space-y-4">
                  {challenges.map((challenge) => (
                    <ChallengeCard key={challenge.id} challenge={challenge} />
                  ))}
                </div>
                <Button 
                  onClick={generateChallenge}
                  disabled={isLoading.challenge}
                  className="w-full mt-6 btn-eco"
                >
                  {isLoading.challenge ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="mr-2"
                    >
                      <Sparkles className="h-4 w-4" />
                    </motion.div>
                  ) : (
                    <Sparkles className="h-4 w-4 mr-2" />
                  )}
                  {isLoading.challenge ? 'A gerar...' : 'Gerar Novo Desafio'}
                </Button>
              </motion.div>

              {/* Achievements */}
              <motion.div variants={cardVariants}>
                <Card className="card-eco">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Award className="h-5 w-5 text-primary" />
                      <span>Minhas Conquistas</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <motion.div whileHover={{ scale: 1.05 }} className="text-center p-4 glass-container">
                        <div className="text-4xl mb-2">♻️</div>
                        <p className="text-xs font-medium">Reciclador</p>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }} className="text-center p-4 glass-container">
                        <div className="text-4xl mb-2">💧</div>
                        <p className="text-xs font-medium">Guardião da Água</p>
                      </motion.div>
                      <motion.div className="text-center p-4 bg-muted/50 rounded-2xl opacity-60">
                        <div className="text-4xl mb-2">🏆</div>
                        <p className="text-xs font-medium text-muted-foreground">Bloqueado</p>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          )}

          {/* Market Page */}
          {currentPage === 'mercado' && (
            <motion.div
              key="mercado"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-8"
            >
              <p className="text-muted-foreground">
                Encontre e apoie negócios locais que compartilham dos seus valores. 
                Usuários EcoTrack têm descontos exclusivos!
              </p>

              {/* Partner Businesses */}
              <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-4">
                <motion.div variants={cardVariants}>
                  <Card className="card-eco">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-success/20 rounded-2xl flex items-center justify-center text-3xl">
                          🥗
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold">Restaurante Semente</h3>
                          <p className="text-sm text-muted-foreground">Comida orgânica e local.</p>
                          <Badge className="mt-2 bg-success/10 text-success border-success/20">
                            10% de desconto
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div variants={cardVariants}>
                  <Card className="card-eco">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-accent/50 rounded-2xl flex items-center justify-center text-3xl">
                          🧼
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold">Beleza Pura Cosméticos</h3>
                          <p className="text-sm text-muted-foreground">Produtos veganos e sem plástico.</p>
                          <Badge className="mt-2 bg-success/10 text-success border-success/20">
                            15% na primeira compra
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>

              {/* Product Suggestions */}
              <motion.div variants={cardVariants}>
                <Card className="glass-container">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Sparkles className="h-5 w-5 text-primary" />
                      <span>Sugestões Sustentáveis</span>
                    </CardTitle>
                    <CardDescription>
                      Escreva o nome de um produto e o nosso assistente irá sugerir uma alternativa sustentável.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Ex: shampoo"
                        value={productInput}
                        onChange={(e) => setProductInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && suggestProduct()}
                        className="flex-1"
                      />
                      <Button 
                        onClick={suggestProduct}
                        disabled={isLoading.product || !productInput.trim()}
                        className="btn-eco"
                      >
                        {isLoading.product ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          >
                            <Sparkles className="h-4 w-4" />
                          </motion.div>
                        ) : (
                          'Gerar'
                        )}
                      </Button>
                    </div>
                    {productSuggestion && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-success/5 border border-success/20 rounded-xl"
                      >
                        <h4 className="font-bold text-success mb-2">Alternativa Sugerida:</h4>
                        <p className="text-sm text-foreground">{productSuggestion}</p>
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          )}

          {/* Assistant Page */}
          {currentPage === 'assistente' && (
            <motion.div
              key="assistente"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-6 h-full flex flex-col"
            >
              {/* Chat Window */}
              <motion.div variants={cardVariants} className="flex-1">
                <Card className="glass-container h-96">
                  <CardContent className="p-0 h-full">
                    <ScrollArea className="h-full p-4">
                      <div className="space-y-4">
                        {chatMessages.map((message) => (
                          <ChatBubble key={message.id} message={message} />
                        ))}
                        {isLoading.chat && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex justify-start"
                          >
                            <div className="glass-container p-4 max-w-[80%]">
                              <motion.div
                                animate={{ opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="text-sm text-muted-foreground"
                              >
                                A responder...
                              </motion.div>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Chat Input */}
              <motion.div variants={cardVariants} className="flex space-x-2">
                <Input
                  placeholder="Pergunte-me algo..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                  className="flex-1"
                />
                <Button 
                  onClick={sendChatMessage}
                  disabled={isLoading.chat || !chatInput.trim()}
                  className="btn-eco"
                >
                  Enviar
                </Button>
              </motion.div>
            </motion.div>
          )}

          {/* Profile Page */}
          {currentPage === 'perfil' && (
            <motion.div
              key="perfil"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-8"
            >
              {/* Profile Header */}
              <motion.div variants={cardVariants} className="text-center">
                <div className="w-24 h-24 bg-gradient-eco rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-foreground">AG</span>
                </div>
                <h2 className="text-2xl font-bold font-jakarta">Alex Green</h2>
                <p className="text-muted-foreground">Membro desde 2025</p>
              </motion.div>

              {/* Impact Summary */}
              <motion.div variants={cardVariants}>
                <Card className="glass-container">
                  <CardContent className="p-6 text-center">
                    <div className="space-y-2">
                      <h3 className="font-semibold text-success">Você já economizou 1.2 Toneladas de CO₂!</h3>
                      <p className="text-sm text-muted-foreground">Isso equivale a plantar 7 árvores.</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Menu Options */}
              <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-3">
                <motion.div variants={cardVariants}>
                  <Button variant="ghost" className="w-full justify-start p-4 h-auto glass-container">
                    <User className="h-5 w-5 mr-3" />
                    Configurações da Conta
                  </Button>
                </motion.div>
                <motion.div variants={cardVariants}>
                  <Button variant="ghost" className="w-full justify-start p-4 h-auto glass-container">
                    <Award className="h-5 w-5 mr-3" />
                    Convidar Amigos
                  </Button>
                </motion.div>
              </motion.div>

              {/* Upgrade Card */}
              <motion.div variants={cardVariants}>
                <Card className="border-2 border-warning/50 bg-gradient-to-br from-warning/5 to-warning/10">
                  <CardContent className="p-6 text-center space-y-4">
                    <h3 className="font-bold text-warning">Torne-se EcoTrack+</h3>
                    <p className="text-sm text-muted-foreground">
                      Desbloqueie relatórios avançados e metas familiares!
                    </p>
                    <Button className="w-full bg-warning text-warning-foreground hover:bg-warning/90">
                      Fazer Upgrade
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <motion.nav 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-0 left-0 right-0 max-w-md mx-auto h-20 glass-container border-t border-border/50 flex justify-around items-center z-20"
      >
        {[
          { id: 'home', icon: Home, label: 'Início' },
          { id: 'analise', icon: BarChart3, label: 'Análise' },
          { id: 'desafios', icon: Trophy, label: 'Desafios' },
          { id: 'mercado', icon: ShoppingCart, label: 'Mercado' },
          { id: 'assistente', icon: Bot, label: 'Assistente' },
          { id: 'perfil', icon: User, label: 'Perfil' }
        ].map((item) => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentPage(item.id)}
            className={`flex flex-col items-center justify-center w-1/6 space-y-1 transition-colors duration-300 ${
              currentPage === item.id ? 'nav-item-active' : 'nav-item'
            }`}
          >
            <item.icon className="h-6 w-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </motion.button>
        ))}
      </motion.nav>
    </div>
  );
};

export default EcoTrack;