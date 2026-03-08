import { motion } from "framer-motion";
import { ArrowLeft, Bot, Globe, Layers, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import GlassCard from "@/components/GlassCard";

const features = [
  {
    icon: Bot,
    title: "AI-Powered Curation",
    description: "Our AI continuously scans news outlets, social media, corporate disclosures, and research publications to surface the most relevant climate stories.",
  },
  {
    icon: Layers,
    title: "7 Climate Sectors",
    description: "Stories are automatically categorized across Energy, Mobility, Food, Industry, Technology, Policy, and Nature for focused exploration.",
  },
  {
    icon: Globe,
    title: "Global Coverage",
    description: "We aggregate sources from around the world, ensuring diverse perspectives on the global climate challenge.",
  },
  {
    icon: Zap,
    title: "Real-Time Updates",
    description: "Our pipeline runs continuously, delivering breaking climate news within minutes of publication.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen pt-24 pb-14">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard hover={false} strong className="p-8 md:p-12 mb-10">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              About <span className="text-primary">ClimateScope</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              ClimateScope is an AI-powered news curation platform dedicated to making climate information accessible, organized, and actionable. In a world overwhelmed by information, we use artificial intelligence to cut through the noise and deliver the climate stories that matter most.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our mission is to democratize access to climate intelligence. Whether you're a policymaker, investor, researcher, or concerned citizen, ClimateScope provides the comprehensive, real-time overview you need to stay informed about the climate transition.
            </p>
          </GlassCard>

          <h2 className="font-display text-2xl font-bold text-foreground mb-6">How It Works</h2>
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <GlassCard className="p-6 h-full">
                  <feature.icon className="w-8 h-8 text-primary mb-3" />
                  <h3 className="font-display font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          <GlassCard hover={false} className="p-8">
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Methodology</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                <strong className="text-foreground">Source Selection:</strong> We monitor thousands of sources including major news outlets (Reuters, Bloomberg, AP), social media platforms (X, Instagram), corporate sustainability reports, government publications, and academic research.
              </p>
              <p>
                <strong className="text-foreground">AI Processing:</strong> Each article is analyzed using advanced language models that extract key information, determine relevance, classify by sector, assess sentiment, and generate concise summaries.
              </p>
              <p>
                <strong className="text-foreground">Quality Control:</strong> Our algorithms prioritize credible sources and cross-reference claims across multiple outlets to ensure accuracy and reduce misinformation.
              </p>
              <p>
                <strong className="text-foreground">Continuous Learning:</strong> The system improves over time, learning from user engagement patterns and editorial feedback to better surface impactful stories.
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
