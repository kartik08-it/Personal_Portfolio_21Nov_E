import { Box, Chip, Container, Paper, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { alpha } from "@mui/material/styles";
import LocalCafeOutlinedIcon from "@mui/icons-material/LocalCafeOutlined";
import CoffeeOutlinedIcon from "@mui/icons-material/CoffeeOutlined";
import LoopOutlinedIcon from "@mui/icons-material/LoopOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import DataObjectOutlinedIcon from "@mui/icons-material/DataObjectOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import RecordVoiceOverOutlinedIcon from "@mui/icons-material/RecordVoiceOverOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";

const practices = [
  {
    icon: MenuBookOutlinedIcon,
    title: "Know the idea. Then know the code.",
    description: "For each core concept in your interview language, learn how it works, write it yourself, and understand when you would use it. Theory and practice belong together.",
  },
  {
    icon: ScienceOutlinedIcon,
    title: "Try it, break it, try again.",
    description: "Change inputs, test edge cases, and see what happens when a condition is false or data is missing. Experiments turn definitions into understanding.",
  },
  {
    icon: RecordVoiceOverOutlinedIcon,
    title: "Practice explaining your thinking.",
    description: "Talk through the problem, your approach, and why it works. Start with a familiar example, connect it to code, and explain trade-offs in plain language.",
  },
];

const questionPrompts = [
  { question: "WHY?", answer: "Why does this functionality exist? What problem does it solve?", color: "primary" },
  { question: "WHEN?", answer: "When is it useful, and when would you choose something else?", color: "secondary" },
  { question: "WHAT?", answer: "What does it do? What values, rules, or parts are involved?", color: "success" },
  { question: "HOW?", answer: "How do you use or implement it, and what happens step by step?", color: "warning" },
];

const coreAreas = [
  { name: "PHP", icon: CodeOutlinedIcon, color: "primary", to: "/preparephp" },
  { name: "Laravel", icon: LayersOutlinedIcon, color: "error" },
  { name: "JavaScript", icon: DataObjectOutlinedIcon, color: "warning" },
  { name: "Object-oriented programming", icon: AccountTreeOutlinedIcon, color: "secondary" },
  { name: "Git & GitHub", icon: GitHubIcon, color: "info" },
  { name: "MySQL", icon: StorageOutlinedIcon, color: "success" },
];

const InterviewPreparation = () => (
  <Box sx={{ minHeight: "75vh", py: { xs: 9, md: 13 }, background: (theme) => `radial-gradient(ellipse at 84% 8%, ${alpha(theme.palette.secondary.main, 0.16)}, transparent 34%), radial-gradient(ellipse at 8% 66%, ${alpha(theme.palette.primary.main, 0.13)}, transparent 38%), radial-gradient(ellipse at 80% 90%, ${alpha(theme.palette.warning.main, 0.09)}, transparent 30%)` }}>
    <Container maxWidth="lg">
      <Chip icon={<PsychologyOutlinedIcon />} label="INTERVIEW PREPARATION" color="primary" variant="outlined" sx={{ mb: 3, fontWeight: 700, letterSpacing: ".08em" }} />
      <Typography variant="h1" sx={{ maxWidth: 940, fontFamily: '"Manrope", sans-serif', fontSize: { xs: "2.6rem", sm: "3.8rem", md: "4.7rem" }, lineHeight: 1.05, fontWeight: 800 }}>
        Prepare to explain what you know, not just repeat it.
      </Typography>
      <Typography sx={{ mt: 3, maxWidth: 780, color: "text.secondary", fontSize: { xs: "1.05rem", md: "1.2rem" }, lineHeight: 1.85 }}>
        Build strong theoretical and practical knowledge of the language you plan to interview in. Learn its core concepts, use them in real code, and practice explaining when and why they matter.
      </Typography>

      <Paper variant="outlined" sx={{ mt: { xs: 5, md: 7 }, p: { xs: 2.5, md: 4 }, borderRadius: 4, width: "100%", borderColor: (theme) => alpha(theme.palette.primary.main, 0.35), background: (theme) => `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.07)}, ${alpha(theme.palette.background.paper, 0.96)} 46%, ${alpha(theme.palette.secondary.main, 0.07)})` }}>
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
          <Box sx={{ display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: 2, color: "primary.main", bgcolor: "action.hover" }}><PsychologyOutlinedIcon /></Box>
          <Typography variant="h5" sx={{ fontWeight: 800 }}>Start with chai. Discover if / else.</Typography>
        </Stack>
        <Typography color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
          We already make decisions with conditions. Give the logic a familiar shape, then translate it into code.
        </Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 1.5 }}>
          <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: (theme) => alpha(theme.palette.primary.main, 0.09), borderColor: (theme) => alpha(theme.palette.primary.main, 0.35) }}>
            <Stack direction="row" spacing={1} alignItems="center"><LocalCafeOutlinedIcon color="primary" /><Typography variant="overline" color="text.secondary" sx={{ fontWeight: 800 }}>IF · chai bani?</Typography></Stack>
            <Typography variant="h6" sx={{ mt: 1, fontWeight: 750 }}>Chai piyunga ☕</Typography>
          </Paper>
          <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.1), borderColor: (theme) => alpha(theme.palette.secondary.main, 0.4) }}>
            <Stack direction="row" spacing={1} alignItems="center"><CoffeeOutlinedIcon color="primary" /><Typography variant="overline" color="text.secondary" sx={{ fontWeight: 800 }}>ELSE IF · coffee bani?</Typography></Stack>
            <Typography variant="h6" sx={{ mt: 1, fontWeight: 750 }}>Coffee piyunga ☕</Typography>
          </Paper>
          <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: (theme) => alpha(theme.palette.warning.main, 0.12), borderColor: (theme) => alpha(theme.palette.warning.main, 0.4) }}>
            <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 800 }}>ELSE · dono nahi?</Typography>
            <Typography variant="h6" sx={{ mt: 1, fontWeight: 750 }}>Kuch nahi piyunga</Typography>
          </Paper>
        </Box>
        <Typography variant="body2" color="primary.main" sx={{ mt: 2, fontWeight: 700 }}>
          if (chaiReady) → chai · else if (coffeeReady) → coffee · else → nothing
        </Typography>
      </Paper>

      <Paper variant="outlined" sx={{ mt: 2, p: { xs: 2.5, md: 3 }, borderRadius: 4, width: "100%", borderColor: (theme) => alpha(theme.palette.info.main, 0.42), background: (theme) => `linear-gradient(110deg, ${alpha(theme.palette.info.main, 0.1)}, ${alpha(theme.palette.background.paper, 0.95)} 60%)` }}>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ sm: "center" }}>
          <Box sx={{ display: "grid", placeItems: "center", flex: "0 0 48px", height: 48, borderRadius: 2, color: "primary.main", bgcolor: "action.hover" }}><LoopOutlinedIcon /></Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>A loop is a habit with a stopping condition.</Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5, lineHeight: 1.7 }}>
              “Is topic ko tab tak padhunga jab tak mind mein set nahi ho jaata.” Find what repeats, what changes each time, and how you know it’s time to stop.
            </Typography>
          </Box>
        </Stack>
      </Paper>

      <Typography variant="h4" sx={{ mt: { xs: 6, md: 8 }, mb: 2.5, fontWeight: 800 }}>Turn understanding into interview practice</Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
        {practices.map(({ icon: Icon, title, description }, index) => (
          <Paper key={title} variant="outlined" sx={{ p: 2.5, borderRadius: 3, borderColor: (theme) => alpha([theme.palette.primary.main, theme.palette.secondary.main, theme.palette.success.main][index], 0.4), background: (theme) => `linear-gradient(145deg, ${alpha([theme.palette.primary.main, theme.palette.secondary.main, theme.palette.success.main][index], 0.1)}, ${theme.palette.background.paper} 75%)` }}>
            <Box sx={{ display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: 2, color: ["primary.main", "secondary.main", "success.main"][index], bgcolor: (theme) => alpha([theme.palette.primary.main, theme.palette.secondary.main, theme.palette.success.main][index], 0.14) }}><Icon /></Box>
            <Typography variant="h6" sx={{ mt: 2, fontWeight: 800 }}>{title}</Typography>
            <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>{description}</Typography>
          </Paper>
        ))}
      </Box>
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 3, color: "text.secondary" }}>
        <CodeOutlinedIcon fontSize="small" color="primary" />
        <Typography variant="body2">Don’t just read code or memorize definitions. Write it, change it, debug it, and explain it in your own words.</Typography>
      </Stack>
      <Paper variant="outlined" sx={{ mt: 3, p: { xs: 2.5, md: 3 }, borderRadius: 4, width: "100%" }}>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>For every concept, be ready to answer:</Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }, gap: 1.5, mt: 2 }}>
          {questionPrompts.map(({ question, answer, color }) => (
            <Box key={question} sx={{ p: 2, borderRadius: 2.5, bgcolor: (theme) => alpha(theme.palette[color].main, 0.13), border: "1px solid", borderColor: (theme) => alpha(theme.palette[color].main, 0.34) }}>
              <Typography variant="overline" sx={{ color: `${color}.main`, fontWeight: 800, letterSpacing: ".08em" }}>{question}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, lineHeight: 1.65 }}>{answer}</Typography>
            </Box>
          ))}
        </Box>
      </Paper>
      <Box sx={{ mt: { xs: 5, md: 7 } }}>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>Interview topics</Typography>
        <Typography color="text.secondary" sx={{ mt: 1, mb: 2.5, lineHeight: 1.7 }}>
          Explore key interview questions I’ve compiled from my personal interview experiences. Choose a topic below to get started—more categories coming soon.
        </Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)", lg: "repeat(6, 1fr)" }, gap: 1.5 }}>
          {coreAreas.map(({ name, icon: Icon, color, to }) => (
            <Paper key={name} component={to ? Link : "div"} to={to} variant="outlined" sx={{ p: 2, minHeight: 112, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 1, textAlign: "center", textDecoration: "none", color: "text.primary", borderRadius: 3, borderColor: (theme) => alpha(theme.palette[color].main, 0.35), background: (theme) => `linear-gradient(145deg, ${alpha(theme.palette[color].main, 0.12)}, ${theme.palette.background.paper} 80%)`, cursor: to ? "pointer" : "default", transition: "transform 160ms ease, box-shadow 160ms ease", "&:hover": to ? { transform: "translateY(-3px)", boxShadow: 4 } : undefined }}>
              <Icon sx={{ color: `${color}.main`, fontSize: 28 }} />
              <Typography variant="body2" sx={{ fontWeight: 750 }}>{name}</Typography>
              {to && <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>Open questions →</Typography>}
            </Paper>
          ))}
        </Box>
      </Box>
    </Container>
  </Box>
);

export default InterviewPreparation;
