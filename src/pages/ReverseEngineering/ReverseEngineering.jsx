import { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import BugReportRoundedIcon from "@mui/icons-material/BugReportRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import DataObjectRoundedIcon from "@mui/icons-material/DataObjectRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import TerminalRoundedIcon from "@mui/icons-material/TerminalRounded";

const trace = [
  { name: "Browser", caption: "User clicks Save", icon: <TerminalRoundedIcon />, evidence: "The profile form sends a PATCH request with the edited fields." },
  { name: "API route", caption: "Request finds its handler", icon: <ArrowForwardRoundedIcon />, evidence: "The route maps PATCH /profile to the profile update handler." },
  { name: "Service", caption: "Rules run", icon: <CodeRoundedIcon />, evidence: "The handler checks the signed-in user, validates fields, and calls the profile service." },
  { name: "Database", caption: "Change is stored", icon: <DataObjectRoundedIcon />, evidence: "The service updates the row for that user and returns the saved profile." },
  { name: "Browser", caption: "UI responds", icon: <ArrowForwardRoundedIcon />, evidence: "The response updates the screen, or shows an error if a step failed." },
];

const takeaways = [
  { number: "01", title: "Watch it run", copy: "Follow real inputs and outputs to see how files work together.", tag: "EXECUTION" },
  { number: "02", title: "Test a guess", copy: "Make a small hypothesis, then use logs or a safe change to check it.", tag: "HYPOTHESIS" },
  { number: "03", title: "Spot familiar shapes", copy: "Routes, services, and data layers show up in many codebases, even when names change.", tag: "PATTERNS" },
  { number: "04", title: "See the trade-offs", copy: "Notice what a shortcut made easier today and harder to change tomorrow.", tag: "DECISIONS" },
  { number: "05", title: "Build debugging instinct", copy: "Trace a symptom to its source and learn what evidence to inspect next time.", tag: "INTUITION" },
];

const ReverseEngineering = () => {
  const [activeStep, setActiveStep] = useState(0);
  const activeTrace = trace[activeStep];

  return (
    <Box sx={{ overflow: "hidden" }}>
      <Box sx={{ position: "relative", py: { xs: 8, md: 12 }, background: (t) => t.palette.mode === "light" ? "radial-gradient(ellipse at 80% 16%, rgba(18,157,135,.12), transparent 34%), radial-gradient(ellipse at 5% 65%, rgba(49,87,213,.09), transparent 34%)" : "radial-gradient(ellipse at 80% 16%, rgba(18,157,135,.16), transparent 34%), radial-gradient(ellipse at 5% 65%, rgba(49,87,213,.15), transparent 34%)" }}>
        <Container maxWidth="lg">
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr .8fr" }, gap: { xs: 5, md: 8 }, alignItems: "center" }}>
            <Box>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 3 }}>
                <Chip icon={<SearchRoundedIcon />} label="REVERSE ENGINEERING" color="primary" variant="outlined" sx={{ fontWeight: 750, letterSpacing: ".07em" }} />
                <Typography variant="caption" color="text.secondary" sx={{ fontFamily: "monospace" }}>FIELD GUIDE / 01</Typography>
              </Stack>
              <Typography variant="h1" sx={{ maxWidth: 720, fontFamily: '"Manrope", sans-serif', fontSize: { xs: "2.65rem", sm: "3.7rem", md: "4.4rem" }, lineHeight: 1.04, fontWeight: 800 }}>
                Read the code by following what it does.
              </Typography>
              <Typography sx={{ mt: 2.5, maxWidth: 620, color: "text.secondary", fontSize: { xs: "1.05rem", md: "1.15rem" }, lineHeight: 1.8 }}>
                Vibe-coded apps can work before anyone fully understands them. When you inherit one, trace a real action through the system. The code starts to make sense as a connected story.
              </Typography>
              <Button variant="contained" href="#trace" endIcon={<ArrowDownwardRoundedIcon />} sx={{ mt: 3 }}>Trace a save action</Button>
            </Box>

            <Paper elevation={0} sx={{ p: 2, borderRadius: 3, bgcolor: "#101827", color: "#d8e2f0", boxShadow: "0 24px 80px rgba(15,23,42,.2)", transform: { md: "rotate(1deg)" } }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 1, pb: 1.5, borderBottom: "1px solid rgba(255,255,255,.12)" }}>
                <Stack direction="row" spacing={0.75}><Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#ff6b6b" }} /><Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#ffc857" }} /><Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#54d6a0" }} /></Stack>
                <Typography variant="caption" sx={{ color: "#9aabc2", fontFamily: "monospace" }}>request.trace</Typography>
                <Chip size="small" label="LIVE MAP" sx={{ height: 22, color: "#7ee0b4", bgcolor: "rgba(84,214,160,.12)", fontFamily: "monospace", fontSize: 10 }} />
              </Stack>
              <Stack spacing={0} sx={{ pt: 1.5 }}>
                {["PATCH /profile", "→ authenticateUser()", "→ validateProfile()", "→ profileService.save()", "→ database.update()", "← 200 · profile saved"].map((line, index) => (
                  <Stack key={line} direction="row" spacing={1.5} alignItems="center" sx={{ py: 0.75, px: 1, borderRadius: 1, bgcolor: index === 3 ? "rgba(84,214,160,.09)" : "transparent" }}>
                    <Typography variant="caption" sx={{ minWidth: 20, color: "#65758b", fontFamily: "monospace" }}>{String(index + 1).padStart(2, "0")}</Typography>
                    <Typography variant="body2" sx={{ color: index === 0 || index === 5 ? "#7ee0b4" : "#c0cce0", fontFamily: "monospace", fontSize: { xs: 11, sm: 13 } }}>{line}</Typography>
                  </Stack>
                ))}
              </Stack>
              <Typography variant="caption" sx={{ display: "block", px: 1, pt: 1.5, color: "#8292a9" }}>One click · five layers · a system you can explain</Typography>
            </Paper>
          </Box>
        </Container>
      </Box>

      <Container id="trace" maxWidth="lg" sx={{ py: { xs: 7, md: 10 }, scrollMarginTop: 100 }}>
        <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "flex-end" }} spacing={2} sx={{ mb: 4 }}>
          <Box>
            <Typography variant="overline" color="primary.main" sx={{ fontWeight: 800, letterSpacing: ".12em" }}>INTERACTIVE TRACE</Typography>
            <Typography variant="h2" sx={{ mt: 0.5, fontWeight: 800, fontFamily: '"Manrope", sans-serif', fontSize: { xs: "2rem", md: "2.8rem" } }}>Where does “Save” go?</Typography>
          </Box>
          <Typography color="text.secondary" sx={{ maxWidth: 390, lineHeight: 1.7 }}>Select a step. Each one gives you a clue to look for when exploring an unfamiliar app.</Typography>
        </Stack>

        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(5, 1fr)" }, gap: 1.25 }}>
          {trace.map((step, index) => (
            <Button key={`${step.name}-${index}`} onClick={() => setActiveStep(index)} aria-pressed={activeStep === index} sx={{ minHeight: 116, display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "space-between", p: 2, textAlign: "left", textTransform: "none", border: "1px solid", borderColor: activeStep === index ? "primary.main" : "divider", bgcolor: activeStep === index ? "action.selected" : "background.paper", borderRadius: 2.5, color: "text.primary", "&:hover": { bgcolor: "action.hover", borderColor: "primary.main" } }}>
              <Stack direction="row" justifyContent="space-between" sx={{ width: "100%" }}><Box sx={{ color: activeStep === index ? "primary.main" : "text.secondary", display: "flex" }}>{step.icon}</Box><Typography variant="caption" sx={{ fontFamily: "monospace", color: "text.secondary" }}>0{index + 1}</Typography></Stack>
              <Box><Typography sx={{ fontWeight: 750 }}>{step.name}</Typography><Typography variant="caption" color="text.secondary">{step.caption}</Typography></Box>
            </Button>
          ))}
        </Box>
        <Paper variant="outlined" sx={{ mt: 2, p: { xs: 2, md: 2.5 }, borderRadius: 2.5, display: "flex", alignItems: "flex-start", gap: 1.5, borderColor: "primary.light" }}>
          <Chip size="small" label="LOOK FOR" color="primary" variant="outlined" sx={{ fontWeight: 750, fontFamily: "monospace" }} />
          <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>{activeTrace.evidence}</Typography>
        </Paper>
      </Container>

      <Box sx={{ bgcolor: "action.hover", py: { xs: 7, md: 9 } }}>
        <Container maxWidth="lg">
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "flex-end" }} justifyContent="space-between" sx={{ mb: 3 }}>
            <Box><Typography variant="overline" color="primary.main" sx={{ fontWeight: 800, letterSpacing: ".12em" }}>WHY BOTHER?</Typography><Typography variant="h2" sx={{ mt: 0.5, fontWeight: 800, fontFamily: '"Manrope", sans-serif', fontSize: { xs: "2rem", md: "2.8rem" } }}>Understanding is a practical skill.</Typography></Box>
            <BugReportRoundedIcon color="primary" sx={{ fontSize: 38 }} />
          </Stack>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }, gap: 1.5 }}>
            {takeaways.map(({ number, title, copy, tag }) => <Paper key={number} variant="outlined" sx={{ p: 2.5, borderRadius: 2.5, bgcolor: "background.paper", minHeight: 150 }}><Stack direction="row" justifyContent="space-between" alignItems="center"><Typography sx={{ fontFamily: "monospace", fontWeight: 800, color: "primary.main" }}>{number}</Typography><Typography variant="caption" sx={{ color: "text.secondary", fontFamily: "monospace", letterSpacing: ".08em" }}>{tag}</Typography></Stack><Typography variant="h6" sx={{ mt: 2, fontWeight: 750 }}>{title}</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 0.75, lineHeight: 1.65 }}>{copy}</Typography></Paper>)}
          </Box>
        </Container>
      </Box>
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 3.5 }, borderRadius: 3, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
          <Box><Typography variant="h5" sx={{ fontWeight: 750 }}>From tracing to designing</Typography><Typography color="text.secondary" sx={{ mt: 0.5 }}>Once you can explain the flow, you can make the next change with confidence.</Typography></Box>
          <Button variant="contained" href="/systemdesign" endIcon={<ArrowForwardRoundedIcon />}>Explore system design</Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default ReverseEngineering;
