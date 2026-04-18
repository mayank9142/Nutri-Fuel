import { useState } from "react";
import { motion } from "framer-motion";
import { useUser } from "@/context/UserContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Bot, Send, Sparkles, MessageCircle, ChevronDown, Loader2 } from "lucide-react";
import { generateCoachResponse, ChatMessage } from "@/lib/gemini";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const QUICK_QUESTIONS = [
  "How can I increase protein?",
  "Best snack for fat loss?",
  "How much water should I drink?",
  "Is skipping meals bad?",
  "How to reduce sugar cravings?",
  "Best pre-workout food?",
];

export default function AICoach() {
  const { profile, weeklyPlan } = useUser();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: profile
        ? `Hey there! 👋 I'm your AI Nutrition Coach. I see you're working on ${profile.fitnessGoal.replace("_", " ")}. Ask me anything about diet, nutrition, or healthy habits!`
        : "Hey there! 👋 I'm your AI Nutrition Coach. Complete your profile first to get personalized advice, or feel free to ask me general nutrition questions!",
    },
  ]);
  const [input, setInput] = useState("");
  const [showQuickQuestions, setShowQuickQuestions] = useState(true);
  const [isTyping, setIsTyping] = useState(false);

  if (!profile) {
    return (
      <div className="container px-4 py-16 text-center">
        <div className="text-6xl mb-4">🤖</div>
        <h2 className="font-display text-2xl font-black text-foreground mb-2">AI Nutrition Coach</h2>
        <p className="text-muted-foreground mb-6">Complete your profile to get personalized coaching.</p>
        <Button variant="hero" onClick={() => navigate("/onboarding")} className="rounded-full px-8">
          Get Started
        </Button>
      </div>
    );
  }

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || isTyping) return;

    const userMsg: Message = { role: "user", content: messageText };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setShowQuickQuestions(false);
    setIsTyping(true);

    try {
      // Map existing messages to Gemini format
      const chatHistory: ChatMessage[] = messages.map(m => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }]
      }));

      const botReply = await generateCoachResponse(chatHistory, messageText, profile, weeklyPlan);
      const assistantMsg: Message = { role: "assistant", content: botReply };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: "assistant", content: "Oops, something went wrong connecting to the AI. Please try again later. 🤖" }]);
    } finally {
      setIsTyping(false);
    }
  };

  const formatMessage = (content: string) => {
    // Advanced markdown-like formatting
    return content.split('\n').map((line, i) => {
      let isBullet = false;
      let isNumbered = false;
      let isHeading1 = false;
      let isHeading2 = false;
      let isHeading3 = false;
      
      let textContent = line;

      // Check block-level formatting
      if (textContent.startsWith('- ') || textContent.startsWith('* ')) {
        isBullet = true;
        textContent = textContent.substring(2);
      } else if (/^\d+\.\s/.test(textContent)) {
        isNumbered = true;
        textContent = textContent.replace(/^\d+\.\s/, '');
      } else if (textContent.startsWith('### ')) {
        isHeading3 = true;
        textContent = textContent.substring(4);
      } else if (textContent.startsWith('## ')) {
        isHeading2 = true;
        textContent = textContent.substring(3);
      } else if (textContent.startsWith('# ')) {
        isHeading1 = true;
        textContent = textContent.substring(2);
      }

      // Handle inline formatting
      let formattedText = textContent;
      // Handle bold
      formattedText = formattedText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      // Handle italic
      formattedText = formattedText.replace(/\*(.*?)\*/g, '<em>$1</em>');
      // Handle code
      formattedText = formattedText.replace(/`(.*?)`/g, '<code class="bg-muted text-card-foreground px-1 py-0.5 rounded text-sm">$1</code>');

      // Return appropriate JSX
      if (isBullet) {
        return (
          <li key={i} className="ml-4 list-disc mt-1 marker:text-primary">
            <span dangerouslySetInnerHTML={{ __html: formattedText }} />
          </li>
        );
      }
      if (isNumbered) {
        return (
          <li key={i} className="ml-4 list-decimal mt-1 marker:text-primary">
            <span dangerouslySetInnerHTML={{ __html: formattedText }} />
          </li>
        );
      }
      if (isHeading1) {
        return <h1 key={i} className="text-2xl font-bold mt-5 mb-2" dangerouslySetInnerHTML={{ __html: formattedText }} />;
      }
      if (isHeading2) {
        return <h2 key={i} className="text-xl font-bold mt-4 mb-2" dangerouslySetInnerHTML={{ __html: formattedText }} />;
      }
      if (isHeading3) {
        return <h3 key={i} className="text-lg font-bold mt-3 mb-2" dangerouslySetInnerHTML={{ __html: formattedText }} />;
      }

      return (
        <p key={i} className={line === '' ? 'h-3' : 'mt-1.5'} dangerouslySetInnerHTML={{ __html: formattedText }} />
      );
    });
  };

  return (
    <div className="container px-4 py-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mx-auto mb-3">
          <Bot className="w-8 h-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-2xl font-black text-foreground">AI Nutrition Coach</h1>
        <p className="text-sm text-muted-foreground mt-1">Your personal diet assistant</p>
      </div>

      {/* Daily tip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="gradient-hero rounded-2xl p-4 mb-6"
      >
        <p className="text-primary-foreground text-sm flex items-center gap-2">
          <Sparkles className="w-4 h-4 flex-shrink-0" />
          <span>
            <strong>Daily Tip:</strong>{" "}
            {profile.fitnessGoal === "weight_loss"
              ? "Eating slowly helps you feel full faster — try putting your fork down between bites!"
              : profile.fitnessGoal === "muscle_building"
              ? "Distribute your protein intake across 4-5 meals for maximum muscle protein synthesis!"
              : profile.fitnessGoal === "weight_gain"
              ? "Add calorie-dense foods like nuts, avocado, and olive oil to increase intake without feeling overly full."
              : "Consistency is more important than perfection. One off day won't ruin your progress!"}
          </span>
        </p>
      </motion.div>

      {/* Chat messages */}
      <div className="space-y-4 mb-4 max-h-[50vh] overflow-y-auto">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "gradient-hero text-primary-foreground rounded-br-md"
                  : "bg-muted/50 text-card-foreground border border-border/50 rounded-bl-md"
              }`}
            >
              {msg.role === "assistant" && (
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Bot className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-bold text-primary">AI Coach</span>
                </div>
              )}
              {msg.role === "assistant" ? formatMessage(msg.content) : msg.content}
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="bg-muted/50 text-card-foreground border border-border/50 rounded-2xl rounded-bl-md px-4 py-3 text-sm leading-relaxed flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-primary" />
              <span className="text-muted-foreground">AI Coach is thinking...</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Quick questions */}
      {showQuickQuestions && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-4"
        >
          <button
            onClick={() => setShowQuickQuestions(!showQuickQuestions)}
            className="text-xs text-muted-foreground mb-2 flex items-center gap-1"
          >
            <MessageCircle className="w-3 h-3" /> Quick questions
            <ChevronDown className="w-3 h-3" />
          </button>
          <div className="flex flex-wrap gap-2">
            {QUICK_QUESTIONS.map(q => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-full hover:bg-primary/20 transition-colors font-medium"
              >
                {q}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Ask me about nutrition, diet tips..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
          className="flex-1 bg-card rounded-xl px-4 py-3 text-sm text-card-foreground placeholder:text-muted-foreground outline-none border border-border/50 focus:border-primary/50"
        />
        <Button
          variant="hero"
          onClick={() => handleSend()}
          disabled={!input.trim() || isTyping}
          className="rounded-xl px-4"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
