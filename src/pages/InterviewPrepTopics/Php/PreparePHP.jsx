import { Box, Chip, Container, Paper, Stack, Typography } from "@mui/material";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import RecordVoiceOverOutlinedIcon from "@mui/icons-material/RecordVoiceOverOutlined";
import QuizOutlinedIcon from "@mui/icons-material/QuizOutlined";

const questionGroups = [
  {
    title: "PHP basics",
    questions: [
      "What is PHP?",
      "What is the current PHP version?",
      "What are the key differences between the current and previous PHP versions?",
      "What new features does the current PHP version bring?",
    ],
  },
  {
    title: "PHP language concepts",
    questions: [
      "What is the difference between echo and print?",
      "What is the difference between == and ===?",
      "What are magic methods in PHP?",
      "What is the difference between include and require?",
      "What is the difference between include_once and require_once?",
      "What are PHP superglobals? Can you name some examples?",
      "What is the difference between a closure and a regular function?",
      "What is a trait in PHP? Show its syntax and explain when you would use one.",
      "How do you resolve method conflicts when using multiple traits?",
      "How does the nullsafe operator (?->) work in PHP, and when should you use it?",
      "What are PHP attributes, and how do they differ from docblocks?",
      "What are PHP enums (backed vs. pure), and when are they preferred over constants?",
      "What are intersection types in PHP, and how do they differ from union types?",
      "How do namespaces work in PHP, and how do they prevent naming collisions?",
    ],
  },
  {
    title: "Object-oriented programming",
    questions: [
      "What are the four pillars of object-oriented programming?",
      "What is encapsulation? How would you implement it in PHP?",
      "What is abstraction? How can PHP classes use it?",
      "What is inheritance, and when would you use it?",
      "What is polymorphism? Can you explain it with a PHP example?",
      "What is an interface in PHP, and how does it differ from an abstract class?",
      "When should you use an abstract class instead of an interface?",
      "What is method overriding in PHP?",
      "How does overloading work in PHP (via __call, __callStatic, __get, __set), and how does it differ from compile-time overloading?",
      "What is the difference between self and static in PHP?",
      "What is late static binding, and how does static:: behave in inheritance hierarchies?",
      "How does object cloning work in PHP, and what does __clone() do?",
      "What is dependency injection, and why does it improve testability and maintainability?",
    ],
  },
  {
    title: "Error handling and databases",
    questions: [
      "How do try, catch, and finally work together in PHP, including return/exception edge cases?",
      "What are the differences between MySQLi and PDO in PHP?",
      "Why should you use prepared statements with PDO or MySQLi?",
    ],
  },
  {
    title: "Ecosystem, autoloading, and standards",
    questions: [
      "What is Composer, and how do composer.json and composer.lock differ?",
      "How does autoloading work in PHP?",
      "What is PSR-4 autoloading, and how do you configure it?",
      "What are the key coding style rules in PSR-12?",
    ],
  },
];

const answerSteps = [
  {
    number: "01",
    icon: HelpOutlineOutlinedIcon,
    title: "Start with what it is",
    prompt: "Define the concept in your own words.",
    detail: "Give the interviewer a clear, direct answer before adding detail. Avoid repeating a memorized definition you cannot explain.",
  },
  {
    number: "02",
    icon: LightbulbOutlinedIcon,
    title: "Explain why it exists",
    prompt: "What problem does it solve, and why is it useful?",
    detail: "Connect the concept to the need behind it. This shows you understand its purpose, not only its name.",
  },
  {
    number: "03",
    icon: BuildOutlinedIcon,
    title: "Walk through how it works",
    prompt: "Describe the steps, rules, or flow involved.",
    detail: "Explain what happens in order. If it helps, write a small example and talk through each part of it.",
  },
  {
    number: "04",
    icon: EventAvailableOutlinedIcon,
    title: "Say when you would use it",
    prompt: "Give a situation where it fits, and mention an alternative when relevant.",
    detail: "Use a real project or everyday scenario. Explain why this is a good fit for that situation.",
  },
  {
    number: "05",
    icon: RecordVoiceOverOutlinedIcon,
    title: "Close with an example and trade-off",
    prompt: "Show it in practice, then mention one limitation or consideration.",
    detail: "A concrete example makes the answer memorable. A brief trade-off shows balanced judgment.",
  },
];

const PreparePHP = () => (
  <Box sx={{ minHeight: "75vh", py: { xs: 9, md: 13 }, background: (theme) => theme.palette.mode === "light" ? "radial-gradient(ellipse at 82% 10%, rgba(18,157,135,.11), transparent 36%), radial-gradient(ellipse at 8% 72%, rgba(49,87,213,.08), transparent 35%)" : "radial-gradient(ellipse at 82% 10%, rgba(18,157,135,.13), transparent 36%), radial-gradient(ellipse at 8% 72%, rgba(49,87,213,.12), transparent 35%)" }}>
    <Container maxWidth="lg">
      <Chip icon={<CodeOutlinedIcon />} label="PHP INTERVIEW PREPARATION" color="primary" variant="outlined" sx={{ mb: 3, fontWeight: 700, letterSpacing: ".08em" }} />
      <Typography variant="h1" sx={{ maxWidth: 900, fontFamily: '"Manrope", sans-serif', fontSize: { xs: "2.6rem", sm: "3.8rem", md: "4.7rem" }, lineHeight: 1.05, fontWeight: 800 }}>
        How to answer an interview question
      </Typography>
      <Typography sx={{ mt: 3, maxWidth: 780, color: "text.secondary", fontSize: { xs: "1.05rem", md: "1.2rem" }, lineHeight: 1.85 }}>
        Before practicing individual PHP questions, learn a simple structure you can use to explain any concept clearly. You don’t need to recite every step word for word; use them to organize what you know.
      </Typography>

      <Box sx={{ mt: { xs: 5, md: 7 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 2 }}>
        {answerSteps.map(({ number, icon: Icon, title, prompt, detail }) => (
          <Paper key={number} variant="outlined" sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 3, bgcolor: "background.paper" }}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <Box sx={{ display: "grid", placeItems: "center", flex: "0 0 48px", height: 48, borderRadius: 2, color: "primary.main", bgcolor: "action.hover" }}>
                <Icon color="primary" />
              </Box>
              <Box>
                <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 800, letterSpacing: ".08em" }}>STEP {number}</Typography>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>{title}</Typography>
                <Typography sx={{ mt: 0.75, fontWeight: 650 }}>{prompt}</Typography>
                <Typography color="text.secondary" sx={{ mt: 0.75, lineHeight: 1.7 }}>{detail}</Typography>
              </Box>
            </Stack>
          </Paper>
        ))}
      </Box>

      <Paper
        elevation={0}
        sx={{
          mt: 3,
          p: { xs: 2.5, md: 3.5 },
          borderRadius: 4,
          border: "1px solid",
          borderColor: "divider",
          // background: (theme) =>
          //   `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.mode === "dark" ? "#1e1b2e" : "#f5f3ff"
          //   } 100%)`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative top accent bar */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 5,
            // background: "linear-gradient(90deg, #6366f1, #ec4899, #f59e0b, #10b981)",
          }}
        />

        <Chip
          label="A QUICK ANSWER CHECKLIST"
          size="small"
          sx={{
            fontWeight: 800,
            letterSpacing: ".08em",
            fontSize: "0.7rem",
            bgcolor: "rgba(99, 102, 241, 0.12)",
            color: "#6366f1",
            borderRadius: 1.5,
          }}
        />

        <Typography
          variant="h5"
          sx={{
            mt: 1.25,
            fontWeight: 800,
            background: "linear-gradient(90deg, #4f46e5, #db2777)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Prepare every question like you actually shipped it in production.
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.75, maxWidth: 680 }}>
          Even if you haven&apos;t used a feature in every real project, structure your answer so the
          interviewer feels like you have worked with it hands-on. Keep a{" "}
          <Box component="span" sx={{ fontWeight: 700, color: "#ec4899" }}>
            slow, measured pace
          </Box>
          —pause briefly between points so each layer lands.
        </Typography>

        {/* Colorful 6-step grid */}
        <Box
          sx={{
            mt: 3,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 1.75,
          }}
        >
          {[
            { step: "01", label: "Question", color: "#6366f1", bg: "rgba(99, 102, 241, 0.08)", hint: "State what is being asked" },
            { step: "02", label: "Definition", color: "#3b82f6", bg: "rgba(59, 130, 246, 0.08)", hint: "One crisp, own-words line" },
            { step: "03", label: "How it works", color: "#06b6d4", bg: "rgba(6, 182, 212, 0.08)", hint: "Under-the-hood flow" },
            { step: "04", label: "Why you choose this", color: "#10b981", bg: "rgba(16, 185, 129, 0.08)", hint: "Trade-offs & benefits" },
            { step: "05", label: "When you use this", color: "#f59e0b", bg: "rgba(245, 158, 11, 0.08)", hint: "Best-fit scenario" },
            { step: "06", label: "How to use this in your project", color: "#ec4899", bg: "rgba(236, 72, 153, 0.08)", hint: "Real class, file, or query" },
          ].map((item) => (
            <Box
              key={item.step}
              sx={{
                p: 1.75,
                borderRadius: 2.5,
                bgcolor: item.bg,
                borderLeft: `4px solid ${item.color}`,
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                transition: "transform 0.15s ease",
                "&:hover": { transform: "translateY(-2px)" },
              }}
            >
              <Box
                sx={{
                  minWidth: 34,
                  height: 34,
                  borderRadius: "50%",
                  bgcolor: item.color,
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  fontWeight: 800,
                  fontSize: "0.8rem",
                  boxShadow: `0 4px 12px ${item.color}40`,
                }}
              >
                {item.step}
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontWeight: 700, color: "text.primary", lineHeight: 1.3 }}>
                  {item.label}
                </Typography>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  {item.hint}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Highlighted Delivery Tip */}
        <Box
          sx={{
            mt: 2.5,
            p: 2,
            borderRadius: 2.5,
            bgcolor: "rgba(245, 158, 11, 0.1)",
            border: "1px dashed rgba(245, 158, 11, 0.5)",
            display: "flex",
            alignItems: "flex-start",
            gap: 1.5,
          }}
        >
          <Typography component="span" sx={{ fontSize: "1.2rem", lineHeight: 1 }}>
            💡
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
            <Box component="span" sx={{ fontWeight: 800, color: "#d97706" }}>
              Delivery tip:
            </Box>{" "}
            Aim for <strong>120–135 words/min</strong> with a 1-second pause after{" "}
            <em>Definition</em> and <em>How it works</em>. End with one concrete PHP example (file,
            class, or query) so your answer sounds like real production experience.
          </Typography>
        </Box>
      </Paper>

      <Box sx={{ mt: { xs: 6, md: 9 } }}>
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 3 }}>
          <QuizOutlinedIcon color="primary" />
          <Box>
            <Typography variant="overline" color="primary.main" sx={{ fontWeight: 800, letterSpacing: ".1em" }}>QUESTIONS I’VE BEEN ASKED</Typography>
            <Typography variant="h2" sx={{ fontWeight: 750, fontFamily: '"Manrope", sans-serif', fontSize: { xs: "2rem", md: "2.8rem" } }}>PHP interview questions</Typography>
          </Box>
        </Stack>
        <Stack spacing={2.5}>
          {questionGroups.map(({ title, questions }) => (
            <Paper key={title} variant="outlined" sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, bgcolor: "background.paper" }}>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: 750 }}>{title}</Typography>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 1.25 }}>
                {questions.map((question, index) => (
                  <Paper key={question} variant="outlined" sx={{ display: "flex", gap: 1.5, alignItems: "flex-start", p: 1.75, borderRadius: 2, bgcolor: "background.default" }}>
                    <Typography color="primary.main" sx={{ fontFamily: "monospace", fontWeight: 800, flex: "0 0 auto" }}>{String(index + 1).padStart(2, "0")}</Typography>
                    <Typography sx={{ lineHeight: 1.65 }}>{question}</Typography>
                  </Paper>
                ))}
              </Box>
            </Paper>
          ))}
        </Stack>
      </Box>
    </Container>
  </Box>
);

export default PreparePHP;
