import { useState, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Sparkles, FlaskConical } from "lucide-react";
import useSfx from "@/hooks/useSfx";

interface Props {
  onComplete: (answers?: number[]) => void;
}

const LDR_QUIZ_DATA = [
  {
    question: "Mood khi nói chuyện hợp năng lượng nè? ⚡️",
    options: [
      "Cười tới rớt hàm 😂",
      "Đồng điệu không cần cố 🎶",
      "聊到停不下來 🗣️",
      "Im lặng cho ngầu 🙂",
    ],
    feedback: "Chuẩn bài! Năng lượng tụi mình là tự nhiên và vui. 💖",
  },
  {
    question: "Câu tiếng Trung muốn nghe từ anh hôm nay? 🀄",
    options: [
      "我在这儿 — Anh ở đây ✨",
      "你不需要一个人坚强 💪",
      "别自责了，抱抱你 🫂",
      "请说 tiếng Việt đi 😒",
    ],
    feedback: "Đã ghi nhớ! Tiếng Trung tình cảm tới nè. 🫶",
  },
  {
    question: "Khi em mệt, anh nên làm gì cho đúng vibe? 🌙",
    options: [
      "Ngồi cạnh và nghe 👂",
      "Ở đó dù em im lặng 🤍",
      "Ship trà sữa matcha 🧋",
      "Seen không trả lời 🙂",
    ],
    feedback: "Anh sẽ ở đó, không bỏ em một mình đâu. 🤝",
  },
  {
    question: "Tinh thần Valentine của tụi mình là gì? 💞",
    options: [
      "Cười cả ngày vs nhau hihihihi 😄",
      "Bớt cô đơn một chút 🤝",
      "爱一点点就好 ❤️",
      "Khoan yêu, bận lắm 😑",
    ],
    feedback: "Đúng rồi, giản dị mà ấm áp mới là lâu bền. ✨",
  },
  {
    question: "Phát âm tiếng Trung của anh nghe sao rồi? 📚",
    options: [
      "Ngon nghẻ, được khen rùi 😎",
      "Cần luyện thêm chút 📖",
      "听起来还不错 👍",
      "Xàm xí, đừng cố 🙃",
    ],
    feedback: "Ok! Anh sẽ luyện cùng em cho vui nha. 🐼",
  },
  {
    question: "Nickname cho 'nhỏ quái vật' nhà mình? 👾",
    options: [
      "Baobeiii",
      "nhỏ khùng flugger🌟",
      "女王 đại nhân, ma vương địa ngục 👑",
      "Ai đây ta? 😶",
    ],
    feedback: "Chốt một cái thiệt cute rồi dùng nha! 💫",
  },
  {
    question: "Chốt câu cuối: 做我的Valentine吧？ 💖",
    options: [
      "同意! Đồng ý 💘",
      "Nghiêng về YES 😉",
      "考慮一下… 🤔",
      "Không, ghim anh 1 tuần 😤",
    ],
    feedback: "Yay! Anh bắn pháo giấy ăn mừng nè~ 🎉",
  },
];

const PhaseQuiz = ({ onComplete }: Props) => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const { play } = useSfx();

  const selectAnswer = (idx: number) => {
    if (selectedAnswer !== null) return; // Prevent multiple clicks
    
    play("pop");
    setSelectedAnswer(idx);
    setShowFeedback(true);
    const newAnswers = [...answers, idx];
    setAnswers(newAnswers);

    // Show feedback for 2 seconds, then move to next question
    setTimeout(() => {
      if (current >= LDR_QUIZ_DATA.length - 1) {
        setTimeout(() => onComplete(newAnswers), 600);
      } else {
        setCurrent((c) => c + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
      }
    }, 2000);
  };

  const q = LDR_QUIZ_DATA[current];

  return (
    <motion.div
      className="flex h-full flex-col px-5 py-6"
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Progress dots */}
      <div className="mb-4 flex items-center justify-center gap-1.5">
        {LDR_QUIZ_DATA.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? "w-5 bg-primary" : i < current ? "w-1.5 bg-primary/50" : "w-1.5 bg-secondary"
            }`}
          />
        ))}
      </div>

      {/* Question card */}
      <div className="flex flex-1 flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ x: 200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -200, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="glass neon-border w-full rounded-2xl p-5 shadow-[0_0_20px_rgba(236,72,153,0.15)]"
          >
            <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
              <FlaskConical className="h-4 w-4 text-primary animate-pulse" />
              <span className="neon-text-pink">{current + 1}/{LDR_QUIZ_DATA.length}</span>
              <Sparkles className="ml-auto h-3 w-3 text-primary/50" />
            </div>
            <p className="mb-5 text-base font-semibold text-foreground">{q.question}</p>

            <div className="flex flex-col gap-2.5">
              {q.options.map((opt, i) => (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => selectAnswer(i)}
                  disabled={selectedAnswer !== null}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                    selectedAnswer === i
                      ? "border-primary bg-primary/20 text-primary shadow-[0_0_10px_var(--primary)]"
                      : selectedAnswer !== null
                      ? "border-primary/10 bg-card/20 text-muted-foreground opacity-50"
                      : "border-primary/15 bg-card/40 text-foreground hover:border-primary/40 hover:bg-primary/10 hover:shadow-[0_0_8px_rgba(236,72,153,0.3)]"
                  }`}
                >
                  <span>{opt}</span>
                  {selectedAnswer === i ? (
                    <span className="text-primary">✓</span>
                  ) : (
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Feedback */}
            {showFeedback && selectedAnswer !== null && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-xl border border-primary/30 bg-primary/10 p-3"
              >
                <p className="text-sm text-primary italic">{q.feedback}</p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default memo(PhaseQuiz);
