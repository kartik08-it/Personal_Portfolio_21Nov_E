import {
  Box,
  Button,
  Chip,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import FactCheckRoundedIcon from "@mui/icons-material/FactCheckRounded";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import { useState } from "react";

const stages = [
  { name: "Explore", label: "FIND THE SHAPE", icon: <ExploreRoundedIcon />, purpose: "Turn a thought into something you can see and try.", actions: ["Sketch the flow", "Generate a rough UI", "Try alternate ideas"], signal: "Does this solve the right problem?", color: "#55c8a3" },
  { name: "Validate", label: "LEARN WHAT'S MISSING", icon: <FactCheckRoundedIcon />, purpose: "Put the prototype in front of real tasks and learn where it breaks.", actions: ["Test key journeys", "Collect useful feedback", "Find edge cases"], signal: "Can people complete the task?", color: "#69a8ff" },
  { name: "Ship", label: "MAKE IT DEPENDABLE", icon: <RocketLaunchRoundedIcon />, purpose: "Harden the useful idea so people can rely on it safely.", actions: ["Review and test code", "Protect data and accounts", "Add recovery and monitoring"], signal: "Can we operate it safely?", color: "#ffbd69" },
];

const groups = [
  {
    title: "Identity and account safety",
    items: [
      { title: "Real login and password handling", explanation: "Let people sign in safely. Store passwords in a protected form, never as readable text.", real: "A building checks that your key belongs to you before letting you in. That way, people know what is happening and what to do next.", tech: "A website hashes a password before saving it, then checks the hash when you sign in. This helps the app handle the situation safely and consistently." },
      { title: "Password reset", explanation: "Give people a safe way to get back into their account if they forget their password.", real: "A bank can verify your identity and help you replace a lost card key. That way, people know what is happening and what to do next.", tech: "The app emails a short lived reset link and lets the user choose a new password. This helps the app handle the situation safely and consistently." },
      { title: "Email verification", explanation: "Check that a person can open the email address they used to sign up.", real: "A delivery service confirms your address by sending a code to your phone. That way, people know what is happening and what to do next.", tech: "The app sends a one time link and marks the email as confirmed after it is opened. This helps the app handle the situation safely and consistently." },
      { title: "Delete account flow", explanation: "Make it clear and possible for people to remove their account and understand what happens to their data.", real: "A gym lets a member cancel their membership and explains when access ends. That way, people know what is happening and what to do next.", tech: "A settings page starts account deletion, confirms the choice, and removes or anonymizes personal data. This helps the app handle the situation safely and consistently." },
      { title: "Onboarding flow", explanation: "Help new people understand the first steps and get started without confusion.", real: "A hotel receptionist explains where to check in and how to use the room key. That way, people know what is happening and what to do next.", tech: "A first sign in shows a short setup guide, asks only necessary questions, and takes the user to their dashboard. This helps the app handle the situation safely and consistently." },
    ],
  },
  {
    title: "Secure foundations",
    items: [
      { title: "Rate limiting", explanation: "Limit how often someone can repeat an action in a short time. This helps prevent abuse and keeps the app available.", real: "A ticket booth serves a set number of people at once so one person cannot block the whole line. That way, people know what is happening and what to do next.", tech: "An API allows a small number of login attempts per minute and briefly blocks repeated guesses. This helps the app handle the situation safely and consistently." },
      { title: "Database backups", explanation: "Keep safe copies of important data so it can be restored after a mistake or outage.", real: "A shop keeps copies of its records in a separate safe in case the main office is damaged. That way, people know what is happening and what to do next.", tech: "The database is backed up on a schedule, and the team checks that a backup can actually be restored. This helps the app handle the situation safely and consistently." },
      { title: "Row level security where appropriate", explanation: "Make sure each person can only see or change the records they are allowed to access.", real: "A school gives each student access to their own report card, not everyone else's. That way, people know what is happening and what to do next.", tech: "A database policy checks the signed in user's ID before returning or updating a row. This helps the app handle the situation safely and consistently." },
      { title: "Keep API keys off the frontend", explanation: "Do not put secret keys in code that is sent to a visitor's browser. Keep secrets on a trusted server.", real: "You would not print the key to your office safe on a public noticeboard. That way, people know what is happening and what to do next.", tech: "The browser calls your server, and the server uses the payment provider's secret key. This helps the app handle the situation safely and consistently." },
    ],
  },
  {
    title: "A usable product",
    items: [
      { title: "Loading and empty states", explanation: "Tell people when the app is working and what to do when there is nothing to show yet.", real: "A café tells you your order is being prepared and lets you know when the menu item is sold out. That way, people know what is happening and what to do next.", tech: "A page shows a spinner while fetching data and a friendly message with an action when the list is empty. This helps the app handle the situation safely and consistently." },
      { title: "Clear error messages", explanation: "Explain what went wrong in plain words and give a useful next step.", real: "A bus display says the next bus is delayed and shows the updated arrival time. That way, people know what is happening and what to do next.", tech: "Instead of 'Error 500', a form says 'We could not save this. Check your connection and try again.'. This helps the app handle the situation safely and consistently." },
      { title: "Form validation", explanation: "Check what people enter and point out missing or incorrect details before saving.", real: "A paper form highlights a missing phone number before it is accepted. That way, people know what is happening and what to do next.", tech: "A signup form explains that an email address needs an @ sign before allowing submission. This helps the app handle the situation safely and consistently." },
      { title: "Responsive mobile layout", explanation: "Make the app comfortable to use on small screens as well as large ones.", real: "A restaurant menu uses a compact layout that is easy to read at a small table or on the go. That way, people know what is happening and what to do next.", tech: "The page stacks cards on a phone and uses columns on a wide monitor. This helps the app handle the situation safely and consistently." },
      { title: "Custom 404 page", explanation: "When someone opens a page that does not exist, help them find their way back.", real: "A sign in a building points visitors to the reception desk if they are lost. That way, people know what is happening and what to do next.", tech: "An unknown URL shows a helpful page with links to Home and the main sections. This helps the app handle the situation safely and consistently." },
    ],
  },
  {
    title: "Operate and earn trust",
    items: [
      { title: "Analytics with appropriate consent", explanation: "Measure how the product is used while respecting people's privacy and choices.", real: "A shop counts how many people visit but asks before recording personal details. That way, people know what is happening and what to do next.", tech: "The app records page visits only after consent when required, and avoids sending sensitive fields. This helps the app handle the situation safely and consistently." },
      { title: "Error tracking", explanation: "Record technical problems so the team can find and fix them, without collecting unnecessary personal data.", real: "A car records a warning code so a mechanic can diagnose what went wrong. That way, people know what is happening and what to do next.", tech: "An error tracking tool captures a stack trace and page context while masking passwords and tokens. This helps the app handle the situation safely and consistently." },
      { title: "Privacy policy", explanation: "Tell people what information you collect, why you need it, and how you handle it.", real: "A club explains why it asks for your contact details and who can see them. That way, people know what is happening and what to do next.", tech: "A website policy lists collected data, analytics tools, retention periods, and contact details for questions. This helps the app handle the situation safely and consistently." },
      { title: "Terms and conditions", explanation: "Explain the rules for using the product, including what people can expect from the service.", real: "A library explains borrowing limits, due dates, and what happens if a book is returned late. That way, people know what is happening and what to do next.", tech: "A service describes acceptable use, account responsibilities, subscription terms, and how to contact support. This helps the app handle the situation safely and consistently." },
    ],
  },
];

const VibeCode = () => {
  const [openExamples, setOpenExamples] = useState({});
  const [activeStage, setActiveStage] = useState(0);
  const toggleExample = (key) => setOpenExamples((current) => ({ ...current, [key]: !current[key] }));
  const stage = stages[activeStage];

  return (
  <Box sx={{ overflow: "hidden" }}>
    <Box sx={{ py: { xs: 8, md: 11 }, background: (t) => t.palette.mode === "light" ? "radial-gradient(ellipse at 82% 10%, rgba(18,157,135,.11), transparent 36%), radial-gradient(ellipse at 8% 72%, rgba(49,87,213,.08), transparent 35%)" : "radial-gradient(ellipse at 82% 10%, rgba(18,157,135,.13), transparent 36%), radial-gradient(ellipse at 8% 72%, rgba(49,87,213,.12), transparent 35%)" }}>
      <Container maxWidth="lg">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 5, md: 8 }, alignItems: "center" }}>
          <Box>
            <Chip icon={<AutoAwesomeIcon />} label="VIBE CODE / FIELD GUIDE" color="primary" variant="outlined" sx={{ mb: 3, fontWeight: 700, letterSpacing: ".08em" }} />
            <Typography variant="h1" sx={{ maxWidth: 750, fontFamily: '"Manrope", sans-serif', fontSize: { xs: "2.7rem", sm: "3.8rem", md: "4.35rem" }, lineHeight: 1.04, fontWeight: 800 }}>Fast to make. Thoughtful enough to ship.</Typography>
            <Typography sx={{ mt: 2.5, maxWidth: 650, color: "text.secondary", fontSize: { xs: "1.05rem", md: "1.15rem" }, lineHeight: 1.8 }}>Vibe coding is a powerful way to explore an idea. Follow the work through three stages to see where speed helps, and where engineering takes over.</Typography>
            <Button sx={{ mt: 3 }} variant="contained" href="#journey" endIcon={<ArrowForwardRoundedIcon />}>Explore the journey</Button>
          </Box>
          <Paper elevation={0} sx={{ p: { xs: 2, md: 2.5 }, borderRadius: 3, bgcolor: "#101827", color: "#e2eaf4", boxShadow: "0 24px 80px rgba(15,23,42,.2)" }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
              <Stack direction="row" spacing={1} alignItems="center"><Box sx={{ color: stage.color, display: "flex" }}>{stage.icon}</Box><Typography sx={{ fontWeight: 750 }}>{stage.name} mode</Typography></Stack>
              <Typography variant="caption" sx={{ color: "#8190a5", fontFamily: "monospace" }}>WORKFLOW / 0{activeStage + 1}</Typography>
            </Stack>
            <Typography variant="caption" sx={{ color: stage.color, fontFamily: "monospace", letterSpacing: ".12em" }}>{stage.label}</Typography>
            <Typography sx={{ mt: 1, mb: 2.5, color: "#c2cede", lineHeight: 1.7, minHeight: { md: 54 } }}>{stage.purpose}</Typography>
            <Stack spacing={1}>
              {stage.actions.map((action, index) => <Stack key={action} direction="row" spacing={1.25} alignItems="center" sx={{ p: 1.25, border: "1px solid rgba(255,255,255,.1)", borderRadius: 1.5, bgcolor: "rgba(255,255,255,.035)" }}><Typography variant="caption" sx={{ color: stage.color, fontFamily: "monospace" }}>0{index + 1}</Typography><Typography variant="body2" sx={{ color: "#d1dbea" }}>{action}</Typography><CheckCircleOutlineIcon sx={{ ml: "auto", fontSize: 17, color: stage.color }} /></Stack>)}
            </Stack>
            <Box sx={{ mt: 2, p: 1.5, borderRadius: 1.5, bgcolor: "rgba(255,255,255,.06)" }}><Typography variant="caption" sx={{ color: "#8798ad", fontFamily: "monospace" }}>SUCCESS QUESTION</Typography><Typography variant="body2" sx={{ mt: 0.4, color: "#fff" }}>{stage.signal}</Typography></Box>
          </Paper>
        </Box>
      </Container>
    </Box>
    <Container id="journey" maxWidth="lg" sx={{ pt: { xs: 5, md: 7 }, scrollMarginTop: 96 }}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25}>
        {stages.map(({ name, label, icon }, index) => <Button key={name} onClick={() => setActiveStage(index)} aria-pressed={activeStage === index} variant={activeStage === index ? "contained" : "outlined"} startIcon={icon} sx={{ flex: 1, justifyContent: "flex-start", py: 1.5, px: 2, borderRadius: 2, textTransform: "none" }}><Box sx={{ textAlign: "left" }}><Typography sx={{ fontWeight: 750, lineHeight: 1.25 }}>{name}</Typography><Typography variant="caption" sx={{ opacity: 0.8 }}>{label}</Typography></Box></Button>)}
      </Stack>
    </Container>
    <Container id="checklist" maxWidth="lg" sx={{ py: { xs: 7, md: 10 }, scrollMarginTop: 96 }}>
      <Typography variant="overline" color="primary.main" sx={{ fontWeight: 800, letterSpacing: ".12em" }}>Before you ship</Typography>
      <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 4 }, mb: 6, borderRadius: 3, bgcolor: "action.hover" }}>
        <Typography variant="h4" sx={{ mb: 1.5, fontWeight: 800, fontFamily: '"Manrope", sans-serif' }}>
          Vibe coding isn’t bad. It’s a different phase of software creation.
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3, maxWidth: 900, lineHeight: 1.8 }}>
          Much of the backlash comes from judging a discovery and prototyping workflow by the standards of long term production engineering. I see vibe coding as a tool for exploring and shaping an idea, not a replacement for engineering discipline.
        </Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 2.5 }}>
          <Box>
            <Typography variant="h6" sx={{ mb: 1, fontWeight: 750 }}>Where it helps</Typography>
            <Box component="ul" sx={{ m: 0, pl: 2.5, color: "text.secondary", "& li": { mb: 1, lineHeight: 1.7 } }}>
              <li><strong>Faster idea to artifact loops:</strong> Try a workflow, layout, or business idea in minutes instead of spending days on setup.</li>
              <li><strong>More people can build:</strong> Domain experts can make useful internal tools for their work without waiting in a backlog.</li>
              <li><strong>Clearer problem framing:</strong> A rough working interface can reveal missing needs and edge cases sooner than a document.</li>
              <li><strong>More room to explore:</strong> Quick prototypes and alternative designs help uncover options worth pursuing.</li>
              <li><strong>More leverage for experienced developers:</strong> Engineers can move faster while using their judgment about system boundaries, security, and debugging.</li>
            </Box>
          </Box>
          <Box>
            <Typography variant="h6" sx={{ mb: 1, fontWeight: 750 }}>Where the criticism comes from</Typography>
            <Typography color="text.secondary" sx={{ mb: 1.25, lineHeight: 1.7 }}>Problems show up when a quick prototype skips the hardening work:</Typography>
            <Box component="ul" sx={{ m: 0, pl: 2.5, color: "text.secondary", "& li": { mb: 1, lineHeight: 1.7 } }}>
              <li><strong>Code nobody owns:</strong> If nobody can read or debug it, a small problem can become a serious outage.</li>
              <li><strong>Hidden security and data flaws:</strong> Weak permissions, exposed secrets, or unsafe inputs may not be obvious in a quick demo.</li>
              <li><strong>Growing technical debt:</strong> Repeated generated fixes can make every next change slower and harder to trust.</li>
            </Box>
          </Box>
        </Box>
        <Box sx={{ mt: 3, p: { xs: 2, md: 2.5 }, borderRadius: 2, bgcolor: "background.paper", borderLeft: "4px solid", borderColor: "primary.main" }}>
          <Typography sx={{ lineHeight: 1.8 }}><strong>A practical rule:</strong> Use vibe coding to explore, prototype, and validate. Then switch to engineering to ship: test the work, review security, make the code understandable, and add monitoring and clear boundaries.</Typography>
        </Box>
      </Paper>
      <Typography variant="h2" sx={{ mt: 1, mb: 2, fontWeight: 750, fontFamily: '"Manrope", sans-serif', fontSize: { xs: "2rem", md: "2.8rem" } }}>A practical release checklist</Typography>
      <Typography sx={{ mb: 4, maxWidth: 760, color: "text.secondary", lineHeight: 1.75 }}>Start with the full checklist, then read through each point below. Every point includes a simple explanation and optional examples.</Typography>

      <Typography variant="h4" sx={{ mb: 2.5, fontWeight: 750, fontFamily: '"Manrope", sans-serif' }}>All checklist points</Typography>
      <Stack spacing={2.5}>
        {groups.map(({ title, items }, groupIndex) => (
          <Paper key={title} variant="outlined" sx={{ p: { xs: 2, md: 3 }, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 750, mb: 1.5 }}>{title}</Typography>
            <Stack direction="row" flexWrap="wrap" useFlexGap gap={1}>
              {items.map(({ title: item }, itemIndex) => <Button key={item} component="a" href={`#check-${groupIndex}-${itemIndex}`} variant="outlined" size="small" sx={{ textTransform: "none", borderRadius: 5, color: "text.secondary", borderColor: "divider" }}>{item}</Button>)}
            </Stack>
          </Paper>
        ))}
      </Stack>

      <Typography variant="h4" sx={{ mt: { xs: 6, md: 8 }, mb: 1, fontWeight: 750, fontFamily: '"Manrope", sans-serif' }}>The points, explained</Typography>
      <Typography sx={{ mb: 3, color: "text.secondary", lineHeight: 1.75 }}>Read each explanation, then choose an example. The answer appears just below its buttons.</Typography>
      <Stack spacing={3}>
        {groups.map(({ title, items }, groupIndex) => (
          <Box key={title}>
            <Typography variant="h5" sx={{ mb: 1.5, fontWeight: 750 }}>{groupIndex + 1}. {title}</Typography>
            <Stack spacing={1.5}>
              {items.map(({ title: item, explanation, real, tech }, itemIndex) => {
                const pointId = `${groupIndex}-${itemIndex}`;
                const realKey = `${pointId}-real`;
                const techKey = `${pointId}-tech`;
                return (
                  <Paper id={`check-${pointId}`} key={item} variant="outlined" sx={{ p: { xs: 2, md: 2.5 }, borderRadius: 2.5, scrollMarginTop: 96 }}>
                    <Stack direction="row" spacing={1.25} alignItems="flex-start">
                      <CheckCircleOutlineIcon color="primary" sx={{ fontSize: 20, mt: "2px" }} />
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="h6" sx={{ fontWeight: 750 }}>{item}</Typography>
                        <Typography color="text.secondary" sx={{ mt: 0.75, mb: 2, lineHeight: 1.8 }}>{explanation}</Typography>
                        <Stack direction="row" spacing={1.25}>
                          <Button fullWidth variant={openExamples[realKey] ? "contained" : "outlined"} onClick={() => toggleExample(realKey)} aria-expanded={Boolean(openExamples[realKey])} aria-controls={`${realKey}-answer`} sx={{ color: openExamples[realKey] ? "#fff" : "#1565c0", borderColor: "#1565c0", bgcolor: openExamples[realKey] ? "#1565c0" : "transparent", "&:hover": { borderColor: "#0d47a1", bgcolor: openExamples[realKey] ? "#0d47a1" : "rgba(21,101,192,.08)" }, textTransform: "none", fontWeight: 700 }}>Real-life example</Button>
                          <Button fullWidth variant={openExamples[techKey] ? "contained" : "outlined"} onClick={() => toggleExample(techKey)} aria-expanded={Boolean(openExamples[techKey])} aria-controls={`${techKey}-answer`} sx={{ color: openExamples[techKey] ? "#fff" : "#2e7d32", borderColor: "#2e7d32", bgcolor: openExamples[techKey] ? "#2e7d32" : "transparent", "&:hover": { borderColor: "#1b5e20", bgcolor: openExamples[techKey] ? "#1b5e20" : "rgba(46,125,50,.08)" }, textTransform: "none", fontWeight: 700 }}>Tech example</Button>
                        </Stack>
                        {openExamples[realKey] && <Paper id={`${realKey}-answer`} variant="outlined" sx={{ mt: 1.25, p: 1.5, borderLeft: "4px solid #1565c0", bgcolor: "rgba(21,101,192,.045)" }}><Typography variant="body2" sx={{ lineHeight: 1.75 }}>{real}</Typography></Paper>}
                        {openExamples[techKey] && <Paper id={`${techKey}-answer`} variant="outlined" sx={{ mt: 1.25, p: 1.5, borderLeft: "4px solid #2e7d32", bgcolor: "rgba(46,125,50,.045)" }}><Typography variant="body2" sx={{ lineHeight: 1.75 }}>{tech}</Typography></Paper>}
                      </Box>
                    </Stack>
                  </Paper>
                );
              })}
            </Stack>
          </Box>
        ))}
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 2.5, lineHeight: 1.7 }}>Treat this as a release checklist, not a universal recipe. Security choices depend on your data model, and analytics should respect user privacy and consent.</Typography>
    </Container>
  </Box>
  );
};

export default VibeCode;
