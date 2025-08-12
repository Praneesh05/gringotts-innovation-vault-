import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Scroll, Trophy, Mail, Phone } from 'lucide-react';
import { LoadingScreen } from '@/components/LoadingScreen';
import { ScrollContainer } from '@/components/ScrollContainer';
import { RegistrationButton } from '@/components/RegistrationButton';
import { InteractiveBook } from '@/components/InteractiveBook';
import { MagicalCard } from '@/components/MagicalCard';
import { EnchantedBackground } from '@/components/EnchantedBackground';
import gringottsLogo from '@/assets/gringotts-logo.jpg';

const Index = () => {
  const [showLoading, setShowLoading] = useState(true);
  const [hasVisited, setHasVisited] = useState(false);

  useEffect(() => {
    const visited = sessionStorage.getItem('hasVisitedGringotts');
    if (visited) {
      setHasVisited(true);
      setShowLoading(false);
    } else {
      // Always show loading for first-time visitors
      setShowLoading(true);
    }
  }, []);

  const handleLoadingComplete = () => {
    sessionStorage.setItem('hasVisitedGringotts', 'true');
    setHasVisited(true);
    setShowLoading(false);
  };

  // Event rounds data for interactive books
  const unlockVaultsPages = [
    {
      title: "Round Overview",
      content: `Welcome to "Unlock the Vaults" - the first challenge in your magical journey.

      This round tests your ability to think creatively and solve complex problems under pressure.

      Teams will face a series of enchanted puzzles that require both logical thinking and innovative approaches.`
    },
    {
      title: "Challenge Format",
      content: `• Duration: 2 hours of intensive problem-solving
      • Team Size: 2-3 magical minds working together
      • Venue: The Grand Hall of Mysteries
      • Equipment: All magical tools provided

      Prepare to unlock secrets that have been hidden for centuries!`
    },
    {
      title: "Judging Criteria",
      content: `Your performance will be evaluated on:

      🎯 Innovation & Creativity (30%)
      🧠 Problem-Solving Approach (25%)
      ⚡ Speed & Efficiency (20%)
      🤝 Team Collaboration (15%)
      🎭 Presentation Style (10%)

      Remember: The most magical solutions often come from thinking outside the vault!`
    }
  ];

  const vaultVisionPages = [
    {
      title: "Vision Quest",
      content: `"Vault of Vision" - Where your magical innovations come to life!

      Present your breakthrough ideas that could revolutionize the wizarding world.

      This is your chance to demonstrate how your magical innovations can solve real-world challenges.`
    },
    {
      title: "Presentation Guidelines",
      content: `• Presentation Time: 10 minutes + 5 minutes Q&A
      • Audience: Panel of magical innovation experts
      • Format: Live demonstration preferred
      • Visual Aids: Magical projections encouraged

      Show us the future of magical innovation!`
    },
    {
      title: "Evaluation Matrix",
      content: `Your magical vision will be assessed on:

      🌟 Innovation Impact (35%)
      🔮 Technical Feasibility (25%)
      💡 Market Potential (20%)
      🎪 Presentation Quality (15%)
      ⚡ Implementation Plan (5%)

      The winning vision will receive funding to make their magical dreams reality!`
    }
  ];

  if (showLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative">
      {/* Enchanted Background with Chandeliers and Candles */}
      <EnchantedBackground />

      <div className="relative z-10">
        {/* Header */}
        <motion.header
          className="sticky top-0 z-40 bg-magical-navy-deep/70 border-b border-magical-gold/30 backdrop-blur-sm"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
        >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <motion.img
            src={gringottsLogo}
            alt="Gringotts Innovation Vault"
            className="h-12 w-auto"
            whileHover={{ scale: 1.05 }}
          />
          <motion.h1
            className="text-xl md:text-2xl font-magical text-magical-gold drop-shadow-glow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            🪙 Gringotts Innovation Vault
          </motion.h1>
        </div>
      </motion.header>

        {/* Navigation */}
        <motion.nav
          className="sticky top-20 z-30 bg-magical-navy-deep/50 backdrop-blur-sm border-b border-magical-gold/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            {[
              { label: 'Overview', id: 'overview' },
              { label: 'Register', id: 'register' },
              { label: 'Rounds', id: 'rounds' },
              { label: 'Rules', id: 'rules' },
              { label: 'Coordinators', id: 'coordinators' }
            ].map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="font-magical text-magical-gold hover:text-magical-gold-glow transition-colors px-3 py-1 rounded text-shadow-glow animate-text-glow"
                whileHover={{ 
                  scale: 1.05, 
                  textShadow: "0 0 15px rgba(198, 168, 42, 0.9), 0 2px 4px rgba(0, 0, 0, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * parseInt(item.id.length.toString()) }}
              >
                {item.label}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.nav>

        {/* Main Content */}
        <img src={gringottsLogo} alt="Gringotts Innovation Vault" className="mx-auto mb-4 " style={{width:"300px",height:"300px"}}/>

        <main className="container mx-auto px-4 py-8 space-y-16">
          {/* Hero Section */}
          <motion.section
            className="text-center py-12"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <motion.h2 
              className="text-4xl md:text-6xl font-magical text-magical-gold mb-4 drop-shadow-glow"
              animate={{
                textShadow: [
                  "0 0 10px rgba(198, 168, 42, 0.5)",
                  "0 0 20px rgba(198, 168, 42, 0.8)",
                  "0 0 10px rgba(198, 168, 42, 0.5)"
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Where Genius Dares
            </motion.h2>
            <motion.h3 
              className="text-4xl md:text-6xl font-magical text-magical-gold mb-4 drop-shadow-glow"
              animate={{
                textShadow: [
                  "0 0 10px rgba(198, 168, 42, 0.5)",
                  "0 0 20px rgba(198, 168, 42, 0.8)",
                  "0 0 10px rgba(198, 168, 42, 0.5)"
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              and Magic Decides
            </motion.h3>
            <motion.p 
              className="text-lg text-parchment/90 max-w-3xl mx-auto leading-relaxed font-medium"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Welcome to the most prestigious innovation challenge in the wizarding world. 
              Where brilliant minds converge to unlock the secrets of magical technology and shape the future.
            </motion.p>
          </motion.section>

        {/* Event Overview */}
        <section id="overview">
          <ScrollContainer>
            <motion.h2 
              className="text-3xl md:text-4xl font-magical text-center mb-8 text-magical-navy-deep font-bold text-shadow-lg"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Event Overview
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {/* When */}
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="flex justify-center mb-4"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <Calendar className="h-12 w-12 text-magical-gold" />
                </motion.div>
                <motion.h4 
                  className="text-xl font-semibold mb-2 text-magical-navy-deep font-magical"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  When
                </motion.h4>
                <motion.p
                  className="text-center text-lg leading-relaxed text-magical-gold text-shadow-glow animate-text-glow font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <strong>August 30, 2024</strong>
                </motion.p>
              </motion.div>

              {/* Where */}
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="flex justify-center mb-4"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <MapPin className="h-12 w-12 text-magical-gold" />
                </motion.div>
                <motion.h4 
                  className="text-xl font-semibold mb-2 text-magical-navy-deep font-magical"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  Where
                </motion.h4>
                <motion.p
                  className="text-center text-lg leading-relaxed text-magical-gold text-shadow-glow animate-text-glow font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <strong>St. Joseph's College Of Engineering</strong>
                </motion.p>
              </motion.div>

              {/* Who */}
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="flex justify-center mb-4"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <Users className="h-12 w-12 text-magical-gold" />
                </motion.div>
                <motion.h4 
                  className="text-xl font-semibold mb-2 text-magical-navy-deep font-magical"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  Who
                </motion.h4>
                <motion.p
                  className="text-center text-lg leading-relaxed text-magical-gold text-shadow-glow animate-text-glow font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  <strong>Teams of 2-3</strong>

                </motion.p>
              </motion.div>
            </div>

            <div className="prose prose-lg max-w-none text-magical-navy-deep"style={{color:"black"}}>
              <motion.p 
                className="text-center mt-4 text-magical-navy-deep font-medium text-shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.8 }}
              >
                Join us for a day of magical innovation,<br/>
                where participants tackle the legendary <strong className="text-magical-gold text-shadow-glow animate-text-glow">"Unlock the Vaults"</strong> challenge<br/>
                and showcase their visions in the <strong className="text-magical-gold text-shadow-glow animate-text-glow">"Vault of Vision"</strong>.
              </motion.p>
            </div>
          </ScrollContainer>
        </section>

        {/* Registration */}
        <section id="register">
          <motion.div
            className="text-center "

            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-3xl font-magical text-magical-gold mb-6 text-shadow-glow animate-text-glow"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Join the Magic
            </motion.h2>
            <motion.p 
              className="text-lg text-magical-navy-deep mb-8 max-w-2xl mx-auto font-medium text-shadow-md"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              Ready to test your innovative spirit? Register now and secure your place among the most brilliant minds 
              in magical innovation.
            </motion.p>
            <RegistrationButton registrationLink="https://example.com/register" />
          </motion.div>
        </section>

        {/* Event Rounds */}
        <section id="rounds">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-3xl font-magical text-magical-gold mb-4 text-shadow-glow animate-text-glow"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              The Magical Challenges
            </motion.h2>
            <motion.p 
              className="text-lg text-magical-navy-deep max-w-3xl mx-auto font-medium text-shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              Two legendary rounds await the brave. Click on each magical tome to discover the secrets within.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <InteractiveBook
                title="Unlock the Vaults"
                description="Problem-solving challenge"
                pages={unlockVaultsPages}
                color="gold"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <InteractiveBook
                title="Vault of Vision"
                description="Innovation showcase"
                pages={vaultVisionPages}
                color="navy"
              />
            </motion.div>
          </div>
        </section>

        {/* Rules */}
        <section id="rules"
          style={{color:"black"}}>
          <ScrollContainer>
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Scroll className="w-12 h-12 mx-auto mb-4 text-magical-gold drop-shadow-glow" />
            </motion.div>
            <motion.h2 
              className="text-3xl font-magical text-magical-gold mb-4 text-shadow-glow animate-text-glow"

              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Sacred Rules of the Vault
            </motion.h2>

            <div className="space-y-6 text-center text-magical-gold text-shadow-glow animate-text-glow">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.h3 
                  className="text-xl font-magical text-magical-gold mb-3 text-shadow-glow animate-text-glow"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  🎯 Participation Guidelines
                </motion.h3>
                <ul className="space-y-2 text-magical-navy-deep font-medium">
                  {[
                    "• Teams must consist of 2-3 members maximum",
                    "• All participants must register before the deadline",
                    "• Magical tools and equipment will be provided",
                    "• Outside magical assistance is strictly forbidden"
                  ].map((rule, index) => (
                    <motion.li
                      key={index}
                      className="text-shadow-sm"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + (index * 0.1), duration: 0.5 }}
                      viewport={{ once: true }}
                    >
                      {rule}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <motion.h3 
                  className="text-xl font-magical text-magical-gold mb-3 text-shadow-glow animate-text-glow"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  ⚖️ Code of Magical Conduct
                </motion.h3>
                <ul className="space-y-2 text-magical-navy-deep font-medium">
                  {[
                    "• Respect all fellow innovators and their magical creations",
                    "• All solutions must be original and created during the event",
                    "• Plagiarism or magical theft will result in immediate disqualification"
                  ].map((rule, index) => (
                    <motion.li
                      key={index}
                      className="text-shadow-sm"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + (index * 0.1), duration: 0.5 }}
                      viewport={{ once: true }}
                    >
                      {rule}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.h3 
                  className="text-xl font-magical text-magical-gold mb-3 text-shadow-glow animate-text-glow"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  🏆 Judging & Awards
                </motion.h3>
                <ul className="space-y-2 text-magical-navy-deep font-medium">
                  {[
                    "• Decisions by the Council of Innovation are final",
                    "• Winners will be announced at the Grand Closing Ceremony"
                  ].map((rule, index) => (
                    <motion.li
                      key={index}
                      className="text-shadow-sm"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.9 + (index * 0.1), duration: 0.5 }}
                      viewport={{ once: true }}
                    >
                      {rule}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </ScrollContainer>
        </section>

        {/* Coordinators */}
        <section id="coordinators">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-3xl font-magical text-magical-gold mb-4 text-shadow-glow animate-text-glow"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Event Coordinators
            </motion.h2>
            <motion.p 
              className="text-lg text-magical-navy-deep font-medium text-shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              Meet the magical minds organizing this extraordinary event
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <MagicalCard>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-magical rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-8 h-8 text-parchment" />
                </div>
                <motion.h3 
                  className="text-xl font-magical text-magical-navy mb-2 text-shadow-md animate-text-float"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  Paulin.A
                </motion.h3>
                <motion.p 
                  className="text-magical-gold mb-4 text-shadow-glow"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  Event Coordinator
                </motion.p>
                <div className="space-y-2 text-sm text-magical-navy-deep font-medium">
                  <motion.div 
                    className="flex items-center justify-center text-shadow-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <Phone className="w-4 h-4 mr-2 text-magical-gold" />
                    <span>9677713438</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center justify-center text-shadow-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6, duration: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <Mail className="w-4 h-4 mr-2 text-magical-gold" />
                    <span>paulinaruldoss@gmail.com</span>
                  </motion.div>
                </div>
              </div>
            </MagicalCard>

            <MagicalCard>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-mystical rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-magical-gold" />
                </div>
                <motion.h3 
                  className="text-xl font-magical text-magical-navy mb-2 text-shadow-md animate-text-float"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  Reethu.V
                </motion.h3>
                <motion.p 
                  className="text-magical-gold mb-4 text-shadow-glow"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  Event Coordinator
                </motion.p>
                <div className="space-y-2 text-sm text-magical-navy-deep font-medium">
                  <motion.div 
                    className="flex items-center justify-center text-shadow-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.9, duration: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <Phone className="w-4 h-4 mr-2 text-magical-gold" />
                    <span>9094947826</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center justify-center text-shadow-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.0, duration: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <Mail className="w-4 h-4 mr-2 text-magical-gold" />
                    <span>reethu.aiml.2022@gmail.com</span>
                  </motion.div>
                </div>
              </div>
            </MagicalCard>

            <MagicalCard>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-magical rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-8 h-8 text-parchment" />
                </div>
                <motion.h3 
                  className="text-xl font-magical text-magical-navy mb-2 text-shadow-md animate-text-float"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.1, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  Valli Viswa Varshini.M
                </motion.h3>
                <motion.p 
                  className="text-magical-gold mb-4 text-shadow-glow"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  Event Coordinator
                </motion.p>
                <div className="space-y-2 text-sm text-magical-navy-deep font-medium">
                  <motion.div 
                    className="flex items-center justify-center text-shadow-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.3, duration: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <Phone className="w-4 h-4 mr-2 text-magical-gold" />
                    <span>6382897656</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center justify-center text-shadow-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.4, duration: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <Mail className="w-4 h-4 mr-2 text-magical-gold" />
                    <span>valliviswavarshini@gmail.com</span>
                  </motion.div>
                </div>
              </div>
            </MagicalCard>
          </div>
        </section>
      </main>

      {/* Footer */}
      <motion.footer
        className="bg-magical-navy text-secondary-foreground py-8 border-t-4 border-magical-gold"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex justify-center items-center mb-4">
              <div className="h-px bg-magical-gold/30 flex-1" />
              <div className="px-4">
                <motion.div
                  className="w-8 h-8 bg-magical-gold rounded-full flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <span className="text-magical-navy font-bold">🪙</span>
                </motion.div>
              </div>
              <div className="h-px bg-magical-gold/30 flex-1" />
            </div>

            <p className="text-magical-gold font-magical mb-2">
              © 2024 Gringotts Innovation Vault
            </p>
            <p className="text-sm text-secondary-foreground/80">
              Where Genius Dares and Magic Decides
            </p>

            <div className="mt-4 flex justify-center space-x-4">
              {['🔮', '⚡', '🌟', '✨'].map((icon, index) => (
                <motion.span
                  key={index}
                  className="text-magical-gold text-xl cursor-pointer"
                  whileHover={{ scale: 1.3, rotate: 10 }}
                  animate={{ 
                    y: [0, -5, 0],
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{ 
                    duration: 2,
                    delay: index * 0.2,
                    repeat: Infinity 
                  }}
                >
                  {icon}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </motion.footer>
      </div>
    </div>
  );
};

export default Index;