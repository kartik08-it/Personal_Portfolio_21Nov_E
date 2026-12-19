import { Box, Chip, Container, Paper, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import RecordVoiceOverOutlinedIcon from "@mui/icons-material/RecordVoiceOverOutlined";

const answerSteps = [
  {
    number: "01",
    icon: HelpOutlineOutlinedIcon,
    title: "Start with what it is",
    prompt: "Define the concept in your own words.",
    detail: "Give the interviewer a clear, direct answer before adding detail. Avoid repeating a memorized definition you cannot explain.",
    color: "primary",
  },
  {
    number: "02",
    icon: LightbulbOutlinedIcon,
    title: "Explain why it exists",
    prompt: "What problem does it solve, and why is it useful?",
    detail: "Connect the concept to the need behind it. This shows you understand its purpose, not only its name.",
    color: "warning",
  },
  {
    number: "03",
    icon: BuildOutlinedIcon,
    title: "Walk through how it works",
    prompt: "Describe the steps, rules, or flow involved.",
    detail: "Explain what happens in order. If it helps, write a small example and talk through each part of it.",
    color: "secondary",
  },
  {
    number: "04",
    icon: EventAvailableOutlinedIcon,
    title: "Say when you would use it",
    prompt: "Give a situation where it fits, and mention an alternative when relevant.",
    detail: "Use a real project or everyday scenario. Explain why this is a good fit for that situation.",
    color: "success",
  },
  {
    number: "05",
    icon: RecordVoiceOverOutlinedIcon,
    title: "Close with an example and trade-off",
    prompt: "Show it in practice, then mention one limitation or consideration.",
    detail: "A concrete example makes the answer memorable. A brief trade-off shows balanced judgment.",
    color: "info",
  },
];

const PreparePHP = () => (
  <Box sx={{ minHeight: "75vh", py: { xs: 9, md: 13 }, background: (theme) => `radial-gradient(ellipse at 82% 10%, ${alpha(theme.palette.primary.main, 0.15)}, transparent 36%), radial-gradient(ellipse at 8% 72%, ${alpha(theme.palette.secondary.main, 0.12)}, transparent 38%)` }}>
    <Container maxWidth="lg">
      <Chip icon={<CodeOutlinedIcon />} label="PHP INTERVIEW PREPARATION" color="primary" variant="outlined" sx={{ mb: 3, fontWeight: 700, letterSpacing: ".08em" }} />
      <Typography variant="h1" sx={{ maxWidth: 900, fontFamily: '"Manrope", sans-serif', fontSize: { xs: "2.6rem", sm: "3.8rem", md: "4.7rem" }, lineHeight: 1.05, fontWeight: 800 }}>
        How to answer an interview question
      </Typography>
      <Typography sx={{ mt: 3, maxWidth: 780, color: "text.secondary", fontSize: { xs: "1.05rem", md: "1.2rem" }, lineHeight: 1.85 }}>
        Before practicing individual PHP questions, learn a simple structure you can use to explain any concept clearly. You don’t need to recite every step word for word; use them to organize what you know.
      </Typography>

      <Box sx={{ mt: { xs: 5, md: 7 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 2 }}>
        {answerSteps.map(({ number, icon: Icon, title, prompt, detail, color }) => (
          <Paper key={number} variant="outlined" sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 3, borderColor: (theme) => alpha(theme.palette[color].main, 0.35), background: (theme) => `linear-gradient(145deg, ${alpha(theme.palette[color].main, 0.1)}, ${theme.palette.background.paper} 76%)` }}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <Box sx={{ display: "grid", placeItems: "center", flex: "0 0 48px", height: 48, borderRadius: 2.5, color: `${color}.main`, bgcolor: (theme) => alpha(theme.palette[color].main, 0.15) }}>
                <Icon />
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

      <Paper variant="outlined" sx={{ mt: 3, p: { xs: 2.5, md: 3.5 }, borderRadius: 3, borderColor: (theme) => alpha(theme.palette.primary.main, 0.4), background: (theme) => `linear-gradient(110deg, ${alpha(theme.palette.primary.main, 0.12)}, ${theme.palette.background.paper} 72%)` }}>
        <Typography variant="overline" color="primary.main" sx={{ fontWeight: 800, letterSpacing: ".1em" }}>A QUICK ANSWER CHECKLIST</Typography>
        <Typography variant="h5" sx={{ mt: 0.5, fontWeight: 800 }}>What is it? Why is it useful? How does it work? When would you use it?</Typography>
        <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.75 }}>
          Finish with a concrete example. If you can answer these in your own words, you’re explaining the concept—not just recalling a definition.
        </Typography>
      </Paper>
    </Container>
  </Box>
);

export default PreparePHP;
