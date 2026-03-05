import { useState } from "react";

const course = {
  title: "Stay Safe Online",
  subtitle: "A Short Course for Workplace Safety",
  totalTime: "6 minutes",
};

const screens = [
  { id: "welcome", type: "welcome" },
  { id: "objectives", type: "objectives" },
  { id: "warmup", type: "warmup" },
  { id: "content1", type: "content" },
  { id: "content2", type: "content" },
  { id: "content3", type: "content" },
  { id: "scenario", type: "scenario" },
  { id: "check1", type: "quiz", qIndex: 0 },
  { id: "check2", type: "quiz", qIndex: 1 },
  { id: "check3", type: "quiz", qIndex: 2 },
  { id: "summary", type: "summary" },
];

const quizData = [
  {
    question: "Which password is the safest?",
    options: ["password123", "MyDog2010", "T!ger$8blue#Rain", "12345678"],
    correct: 2,
    feedback: {
      correct: "Yes! This password is long and uses letters, numbers, and symbols. That makes it very hard to guess.",
      wrong: "Not quite. A safe password is long (12+ characters) and includes letters, numbers, AND symbols — like T!ger$8blue#Rain.",
    },
  },
  {
    question: "You get an email that says: "URGENT — your account is locked. Click here now to fix it." What do you do?",
    options: [
      "Click the link right away.",
      "Stop. Do not click. Check with your supervisor or IT team first.",
      "Reply to the email with your password.",
      "Forward it to everyone at work.",
    ],
    correct: 1,
    feedback: {
      correct: "Correct! Urgent, scary language is a warning sign. Always pause and check before you click anything.",
      wrong: "Not quite. Emails that say URGENT and ask you to click are often fake. Stop, do not click, and check with someone you trust first.",
    },
  },
  {
    question: "Your coworker asks for your work login password to finish a report. What should you do?",
    options: [
      "Share your password — it is just this one time.",
      "Write it on a sticky note for them.",
      "Do not share it. Offer to log in yourself or ask a supervisor for help.",
      "Send it in a text message.",
    ],
    correct: 2,
    feedback: {
      correct: "That is right! Never share your password — not even with coworkers. If someone needs access, a supervisor can help find a safe way.",
      wrong: "Passwords should never be shared. If a coworker needs something, a supervisor can help find a safe solution.",
    },
  },
];

const glossary = [
  { term: "Password", def: "A secret word or code you use to log in. Only you should know it." },
  { term: "Phishing", def: "A fake message that tries to trick you into giving personal information." },
  { term: "Personal information", def: "Details about you — like your name, address, ID number, or bank account." },
  { term: "Link", def: "Text or a button in an email or website that takes you somewhere else when you click it." },
  { term: "Scam", def: "A trick designed to steal your money or information." },
];

// ─── Color tokens ───────────────────────────────────────────────
const C = {
  bg: "#F5F3EE",
  card: "#FFFFFF",
  navy: "#1B3A5C",
  teal: "#2A7F6F",
  amber: "#E8A020",
  amberLight: "#FFF4DC",
  red: "#C0392B",
  redLight: "#FDECEA",
  green: "#1E7B47",
  greenLight: "#E6F7EE",
  muted: "#6B7280",
  border: "#DDD8CE",
  text: "#1C1917",
};

// ─── Shared components ───────────────────────────────────────────
function ProgressBar({ current, total }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div style={{ padding: "12px 24px 0", background: C.bg }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
        <span style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 13, color: C.muted, fontStyle: "italic" }}>
          {course.title}
        </span>
        <span style={{ fontFamily: "monospace", fontSize: 12, color: C.muted, background: C.amberLight, padding: "2px 8px", borderRadius: 20, border: `1px solid ${C.amber}` }}>
          {current} / {total}
        </span>
      </div>
      <div style={{ height: 6, background: C.border, borderRadius: 99, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${C.teal}, ${C.amber})`,
            borderRadius: 99,
            transition: "width 0.5s cubic-bezier(.4,0,.2,1)",
          }}
        />
      </div>
    </div>
  );
}

function NavButtons({ onBack, onNext, backLabel = "← Back", nextLabel = "Continue →", nextDisabled = false }) {
  return (
    <div style={{ display: "flex", gap: 12, marginTop: 28, justifyContent: "flex-end" }}>
      {onBack && (
        <button onClick={onBack} style={btnStyle("ghost")}>
          {backLabel}
        </button>
      )}
      <button onClick={onNext} disabled={nextDisabled} style={btnStyle("primary", nextDisabled)}>
        {nextLabel}
      </button>
    </div>
  );
}

function btnStyle(variant, disabled = false) {
  const base = {
    padding: "12px 24px",
    borderRadius: 10,
    fontSize: 15,
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 600,
    cursor: disabled ? "not-allowed" : "pointer",
    border: "none",
    transition: "all 0.2s",
    letterSpacing: 0.2,
  };
  if (variant === "primary") return { ...base, background: disabled ? "#B0C4C4" : C.teal, color: "#fff" };
  if (variant === "ghost") return { ...base, background: "transparent", color: C.navy, border: `1.5px solid ${C.border}` };
  if (variant === "amber") return { ...base, background: C.amber, color: "#fff" };
  return base;
}

function Tag({ children, color = C.teal }) {
  return (
    <span
      style={{
        display: "inline-block",
        background: color + "22",
        color,
        border: `1px solid ${color}55`,
        borderRadius: 6,
        fontSize: 12,
        fontWeight: 700,
        padding: "2px 10px",
        letterSpacing: 0.5,
        textTransform: "uppercase",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {children}
    </span>
  );
}

function Card({ children, style = {} }) {
  return (
    <div
      style={{
        background: C.card,
        border: `1.5px solid ${C.border}`,
        borderRadius: 16,
        padding: "24px 28px",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── Screen components ───────────────────────────────────────────

function WelcomeScreen({ onNext }) {
  return (
    <div style={{ textAlign: "center", maxWidth: 560, margin: "0 auto", padding: "32px 0 8px" }}>
      {/* Icon */}
      <div
        style={{
          width: 88,
          height: 88,
          background: `linear-gradient(135deg, ${C.teal}, ${C.navy})`,
          borderRadius: "50%",
          margin: "0 auto 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 40,
          boxShadow: `0 8px 32px ${C.teal}44`,
        }}
      >
        🛡️
      </div>

      <Tag color={C.amber}>Self-Paced · 6 Minutes</Tag>

      <h1
        style={{
          fontFamily: "'Crimson Pro', Georgia, serif",
          fontSize: 36,
          fontWeight: 700,
          color: C.navy,
          margin: "16px 0 8px",
          lineHeight: 1.2,
        }}
      >
        Stay Safe Online
      </h1>
      <p style={{ fontFamily: "'DM Sans', sans-serif", color: C.muted, fontSize: 16, marginBottom: 28 }}>
        A short course for workers at nonprofit, community, and business organizations.
      </p>

      <Card style={{ textAlign: "left", marginBottom: 28 }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: C.text, margin: "0 0 14px", fontWeight: 600 }}>
          In this course, you will:
        </p>
        {[
          "Learn how to create a strong password",
          "Recognize fake messages (called phishing)",
          "Know how to protect your personal information",
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
            <span style={{ color: C.teal, fontSize: 18, marginTop: 1 }}>✓</span>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: C.text }}>{item}</span>
          </div>
        ))}
      </Card>

      <Card style={{ background: C.amberLight, border: `1.5px solid ${C.amber}55`, textAlign: "left" }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.navy, margin: 0 }}>
          <strong>How to use this course:</strong> Read each screen. Then click <strong>Continue</strong> to move forward. You can click <strong>Back</strong> at any time. There are no wrong answers in the practice activities.
        </p>
      </Card>

      <NavButtons onNext={onNext} nextLabel="Start the Course →" />
    </div>
  );
}

function ObjectivesScreen({ onBack, onNext }) {
  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "24px 0 8px" }}>
      <Tag>Learning Objectives</Tag>
      <h2 style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 28, color: C.navy, margin: "12px 0 6px" }}>
        What You Will Learn
      </h2>
      <p style={{ fontFamily: "'DM Sans', sans-serif", color: C.muted, fontSize: 15, marginBottom: 24 }}>
        By the end of this course, you will be able to:
      </p>

      {[
        {
          num: "01",
          verb: "Create",
          text: "a strong password that protects your accounts.",
          icon: "🔑",
        },
        {
          num: "02",
          verb: "Identify",
          text: "warning signs of a fake or dangerous message.",
          icon: "🔍",
        },
        {
          num: "03",
          verb: "Describe",
          text: "two steps to protect your personal information online.",
          icon: "🛡️",
        },
      ].map((obj) => (
        <Card
          key={obj.num}
          style={{ display: "flex", gap: 16, marginBottom: 14, alignItems: "flex-start" }}
        >
          <div
            style={{
              minWidth: 44,
              height: 44,
              background: C.navy,
              color: "#fff",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
              fontWeight: 700,
              fontFamily: "monospace",
            }}
          >
            {obj.num}
          </div>
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: C.text, margin: 0 }}>
              <strong style={{ color: C.teal }}>{obj.verb}</strong> {obj.text}
            </p>
          </div>
          <span style={{ fontSize: 24, marginLeft: "auto" }}>{obj.icon}</span>
        </Card>
      ))}

      <Card style={{ background: `${C.teal}11`, border: `1.5px solid ${C.teal}33`, marginTop: 6 }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.teal, margin: 0, fontWeight: 600 }}>
          💡 You already have experience protecting things that are important to you. This course builds on that knowledge.
        </p>
      </Card>

      <NavButtons onBack={onBack} onNext={onNext} />
    </div>
  );
}

function WarmupScreen({ onBack, onNext }) {
  const [selected, setSelected] = useState(null);

  const items = [
    { id: "a", label: "A lock on your front door" },
    { id: "b", label: "A PIN number on your bank card" },
    { id: "c", label: "Keeping your ID in a safe place" },
    { id: "d", label: "All of the above" },
  ];

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "24px 0 8px" }}>
      <Tag color={C.amber}>Warm-Up Activity</Tag>
      <h2 style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 28, color: C.navy, margin: "12px 0 6px" }}>
        Let's Start with What You Know
      </h2>
      <p style={{ fontFamily: "'DM Sans', sans-serif", color: C.text, fontSize: 15, marginBottom: 20 }}>
        You already protect important things every day. Which of these is an example of protecting something valuable?
      </p>
      <p style={{ fontFamily: "'DM Sans', sans-serif", color: C.muted, fontSize: 13, marginBottom: 16, fontStyle: "italic" }}>
        There is no wrong answer. This is just to get us thinking.
      </p>

      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => setSelected(item.id)}
          style={{
            display: "block",
            width: "100%",
            textAlign: "left",
            padding: "14px 18px",
            marginBottom: 10,
            borderRadius: 10,
            border: `1.5px solid ${selected === item.id ? C.teal : C.border}`,
            background: selected === item.id ? `${C.teal}11` : C.card,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 15,
            color: C.text,
            cursor: "pointer",
            transition: "all 0.2s",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span
            style={{
              width: 22,
              height: 22,
              borderRadius: "50%",
              border: `2px solid ${selected === item.id ? C.teal : C.border}`,
              background: selected === item.id ? C.teal : "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {selected === item.id && <span style={{ color: "#fff", fontSize: 13 }}>✓</span>}
          </span>
          {item.label}
        </button>
      ))}

      {selected && (
        <Card style={{ background: C.greenLight, border: `1.5px solid ${C.green}44`, marginTop: 8 }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.green, margin: 0, fontWeight: 600 }}>
            ✓ Great thinking! All of these protect something valuable. Online safety works the same way — you use "locks" to protect your accounts and information.
          </p>
        </Card>
      )}

      <NavButtons onBack={onBack} onNext={onNext} nextDisabled={false} />
    </div>
  );
}

const contentSlides = [
  {
    tag: "Topic 1 of 3",
    tagColor: C.teal,
    title: "Create a Strong Password",
    icon: "🔑",
    iconBg: C.teal,
    intro:
      "A password is a secret code. It protects your accounts at work and at home. A weak password is easy to guess. A strong password is hard to guess.",
    sections: [
      {
        heading: "A Strong Password:",
        points: [
          "Is at least 12 characters long",
          "Uses UPPERCASE and lowercase letters",
          "Includes numbers (like 8 or 3)",
          "Includes symbols (like ! or #)",
        ],
      },
      {
        heading: "Example — Weak vs. Strong:",
        comparison: [
          { label: "❌  Weak", value: "password123", color: C.red, bg: C.redLight },
          { label: "✓  Strong", value: "T!ger$8blue#Rain", color: C.green, bg: C.greenLight },
        ],
      },
    ],
    tip: "💡 Tip: Never share your password with anyone — not your coworker, not your supervisor, not even IT staff by email. If you forget your password, use the "Forgot Password" button.",
    designNote: "[DESIGN NOTE: Show a visual password strength meter graphic. Use a red → yellow → green color scale.]",
  },
  {
    tag: "Topic 2 of 3",
    tagColor: "#7C3AED",
    title: "Recognize Fake Messages",
    icon: "🎣",
    iconBg: "#7C3AED",
    intro:
      'A "phishing" message is a fake email, text, or call. It tries to trick you. The goal is to steal your password, money, or personal information.',
    vocabulary: { term: "Phishing", def: "A fake message that tricks you into giving private information." },
    sections: [
      {
        heading: "Warning Signs of a Fake Message:",
        points: [
          "It says URGENT or ACT NOW",
          "It asks for your password or bank number",
          "The email address looks wrong (like: support@g00gle.net)",
          "There are spelling mistakes",
          "It asks you to click a link right away",
        ],
      },
    ],
    scenario: {
      label: "Example Message:",
      text: "URGENT: Your account is locked. Click here now to enter your password or you will lose access.",
      note: "⚠️ This is a phishing message. Do NOT click the link. Contact your IT team or supervisor instead.",
      bg: C.redLight,
      border: C.red,
    },
    tip: "💡 Tip: If a message makes you feel scared or rushed, STOP. Real companies do not ask for your password by email or text.",
    designNote: "[DESIGN NOTE: Show an annotated screenshot of a fake email with arrows pointing to warning signs. Use red callout boxes.]",
  },
  {
    tag: "Topic 3 of 3",
    tagColor: "#B45309",
    title: "Protect Your Personal Information",
    icon: "🛡️",
    iconBg: "#B45309",
    intro:
      "Personal information includes your name, home address, ID number, and bank details. Protecting this information is important at work and online.",
    sections: [
      {
        heading: "Do This — Every Time:",
        points: [
          "Only share personal information on secure websites (look for https:// in the web address)",
          "Do not use public Wi-Fi for banking or work accounts",
          "Log out of your accounts when you are done",
          "Do not leave your computer or phone unlocked when you walk away",
        ],
      },
      {
        heading: "At Work — Also Remember:",
        points: [
          "Do not share client or customer information with people outside your organization",
          "Ask your supervisor before sending personal information by email",
        ],
      },
    ],
    tip: "💡 Tip: Think of your personal information like cash in your wallet. You would not leave your wallet open on a table. Treat your information the same way.",
    designNote: "[DESIGN NOTE: Show a split image — one side shows a locked padlock (safe), one side shows an open padlock (unsafe). Use simple icons.]",
  },
];

function ContentScreen({ slide, onBack, onNext }) {
  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "24px 0 8px" }}>
      <Tag color={slide.tagColor}>{slide.tag}</Tag>

      <div style={{ display: "flex", alignItems: "center", gap: 14, margin: "14px 0 18px" }}>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: slide.iconBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
            flexShrink: 0,
            boxShadow: `0 4px 16px ${slide.iconBg}44`,
          }}
        >
          {slide.icon}
        </div>
        <h2 style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 28, color: C.navy, margin: 0, lineHeight: 1.2 }}>
          {slide.title}
        </h2>
      </div>

      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: C.text, lineHeight: 1.6, marginBottom: 18 }}>
        {slide.intro}
      </p>

      {slide.vocabulary && (
        <Card style={{ background: `${slide.tagColor}11`, border: `1.5px solid ${slide.tagColor}33`, marginBottom: 16 }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, margin: 0 }}>
            <strong style={{ color: slide.tagColor }}>New Word — {slide.vocabulary.term}:</strong>{" "}
            <span style={{ color: C.text }}>{slide.vocabulary.def}</span>
          </p>
        </Card>
      )}

      {slide.sections.map((section, si) => (
        <div key={si} style={{ marginBottom: 18 }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, color: C.navy, margin: "0 0 10px", textTransform: "uppercase", letterSpacing: 0.4 }}>
            {section.heading}
          </p>
          {section.points &&
            section.points.map((pt, pi) => (
              <div key={pi} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: slide.iconBg,
                    marginTop: 7,
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: C.text, lineHeight: 1.5 }}>
                  {pt}
                </span>
              </div>
            ))}
          {section.comparison &&
            section.comparison.map((c, ci) => (
              <div
                key={ci}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 8,
                  padding: "10px 14px",
                  borderRadius: 8,
                  background: c.bg,
                  border: `1px solid ${c.color}44`,
                }}
              >
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 700, color: c.color, minWidth: 80 }}>
                  {c.label}
                </span>
                <span style={{ fontFamily: "monospace", fontSize: 15, color: c.color, fontWeight: 700 }}>{c.value}</span>
              </div>
            ))}
        </div>
      ))}

      {slide.scenario && (
        <Card
          style={{
            background: slide.scenario.bg,
            border: `1.5px solid ${slide.scenario.border}44`,
            marginBottom: 16,
          }}
        >
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 700, color: C.red, textTransform: "uppercase", letterSpacing: 0.4, margin: "0 0 6px" }}>
            {slide.scenario.label}
          </p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.text, fontStyle: "italic", margin: "0 0 10px", padding: "8px 12px", background: "#fff", borderRadius: 6 }}>
            "{slide.scenario.text}"
          </p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.red, fontWeight: 600, margin: 0 }}>
            {slide.scenario.note}
          </p>
        </Card>
      )}

      <Card style={{ background: C.amberLight, border: `1.5px solid ${C.amber}55` }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#92400E", margin: 0 }}>{slide.tip}</p>
      </Card>

      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#AAA", marginTop: 14, fontStyle: "italic" }}>
        {slide.designNote}
      </p>

      <NavButtons onBack={onBack} onNext={onNext} />
    </div>
  );
}

function ScenarioScreen({ onBack, onNext }) {
  const [choice, setChoice] = useState(null);

  const options = [
    { id: "a", text: "Click the link in the email to see what happens." },
    { id: "b", text: "Delete the email and tell your supervisor right away." },
    { id: "c", text: "Reply to the email and ask if it is real." },
  ];

  const feedback = {
    a: { ok: false, msg: "This is not safe. Clicking unknown links can put your computer and your organization at risk. Always check with your supervisor first." },
    b: { ok: true, msg: "Excellent! This is the right step. You protected yourself and helped your organization by reporting it." },
    c: { ok: false, msg: "Replying lets the sender know your email is active. This can lead to more scam messages. Do not reply — tell your supervisor instead." },
  };

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "24px 0 8px" }}>
      <Tag color={C.amber}>Workplace Scenario</Tag>
      <h2 style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 28, color: C.navy, margin: "12px 0 18px" }}>
        What Would You Do?
      </h2>

      <Card style={{ background: C.amberLight, border: `1.5px solid ${C.amber}55`, marginBottom: 20 }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 700, color: "#92400E", margin: "0 0 10px", textTransform: "uppercase", letterSpacing: 0.3 }}>
          The Situation
        </p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: C.text, lineHeight: 1.6, margin: 0 }}>
          Amara works at a community health clinic. She gets an email at work. The email says:
        </p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontStyle: "italic", color: C.text, margin: "12px 0 0", background: "#fff", padding: 12, borderRadius: 8 }}>
          "Dear Staff — Your email password expires TODAY. Click here immediately to keep your account active. Failure to act will result in permanent loss of access."
        </p>
      </Card>

      <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 15, color: C.navy, marginBottom: 14 }}>
        What should Amara do?
      </p>

      {options.map((opt) => {
        const isSelected = choice === opt.id;
        const fb = choice ? feedback[opt.id] : null;
        return (
          <button
            key={opt.id}
            onClick={() => !choice && setChoice(opt.id)}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              padding: "14px 18px",
              marginBottom: 10,
              borderRadius: 10,
              border: `1.5px solid ${
                isSelected ? (feedback[opt.id].ok ? C.green : C.red) : C.border
              }`,
              background: isSelected ? (feedback[opt.id].ok ? C.greenLight : C.redLight) : C.card,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 15,
              color: C.text,
              cursor: choice ? "default" : "pointer",
              transition: "all 0.2s",
            }}
          >
            <span style={{ marginRight: 10 }}>
              {isSelected ? (feedback[opt.id].ok ? "✓" : "✗") : "○"}
            </span>
            {opt.text}
          </button>
        );
      })}

      {choice && (
        <Card
          style={{
            background: feedback[choice].ok ? C.greenLight : C.redLight,
            border: `1.5px solid ${feedback[choice].ok ? C.green : C.red}44`,
            marginTop: 8,
          }}
        >
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: feedback[choice].ok ? C.green : C.red, margin: 0, fontWeight: 600 }}>
            {feedback[choice].ok ? "✓ Correct! " : "Not quite — "}
            {feedback[choice].msg}
          </p>
        </Card>
      )}

      <NavButtons onBack={onBack} onNext={onNext} />
    </div>
  );
}

function QuizScreen({ qIndex, answers, onAnswer, onBack, onNext }) {
  const q = quizData[qIndex];
  const selected = answers[qIndex];

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "24px 0 8px" }}>
      <Tag color={C.navy}>Knowledge Check — {qIndex + 1} of {quizData.length}</Tag>
      <h2 style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 26, color: C.navy, margin: "12px 0 6px", lineHeight: 1.3 }}>
        {q.question}
      </h2>
      <p style={{ fontFamily: "'DM Sans', sans-serif", color: C.muted, fontSize: 13, marginBottom: 20, fontStyle: "italic" }}>
        Select the best answer.
      </p>

      {q.options.map((opt, i) => {
        const isSelected = selected === i;
        const isCorrect = i === q.correct;
        const showResult = selected !== undefined;
        return (
          <button
            key={i}
            onClick={() => selected === undefined && onAnswer(qIndex, i)}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              padding: "14px 18px",
              marginBottom: 10,
              borderRadius: 10,
              border: `1.5px solid ${
                showResult && isSelected
                  ? isCorrect
                    ? C.green
                    : C.red
                  : showResult && isCorrect
                  ? C.green
                  : C.border
              }`,
              background:
                showResult && isSelected
                  ? isCorrect
                    ? C.greenLight
                    : C.redLight
                  : showResult && isCorrect
                  ? C.greenLight
                  : C.card,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 15,
              color: C.text,
              cursor: showResult ? "default" : "pointer",
              transition: "all 0.2s",
            }}
          >
            <span style={{ marginRight: 12, fontWeight: 700, color: C.muted }}>{String.fromCharCode(65 + i)}.</span>
            {opt}
            {showResult && isCorrect && (
              <span style={{ float: "right", color: C.green, fontWeight: 700 }}>✓</span>
            )}
            {showResult && isSelected && !isCorrect && (
              <span style={{ float: "right", color: C.red, fontWeight: 700 }}>✗</span>
            )}
          </button>
        );
      })}

      {selected !== undefined && (
        <Card
          style={{
            background: selected === q.correct ? C.greenLight : C.redLight,
            border: `1.5px solid ${selected === q.correct ? C.green : C.red}44`,
            marginTop: 4,
          }}
        >
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: selected === q.correct ? C.green : C.red, margin: 0 }}>
            {selected === q.correct ? q.feedback.correct : q.feedback.wrong}
          </p>
        </Card>
      )}

      <NavButtons onBack={onBack} onNext={onNext} nextDisabled={selected === undefined} />
    </div>
  );
}

function SummaryScreen({ answers, onBack }) {
  const score = answers.filter((a, i) => a === quizData[i].correct).length;
  const passed = score >= 2;

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "24px 0 8px" }}>
      <Tag color={passed ? C.green : C.amber}>Course Complete</Tag>

      <div
        style={{
          textAlign: "center",
          padding: "28px 0 20px",
        }}
      >
        <div style={{ fontSize: 56, marginBottom: 12 }}>{passed ? "🏅" : "📖"}</div>
        <h2 style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 32, color: C.navy, margin: "0 0 8px" }}>
          {passed ? "Well Done!" : "Keep Learning!"}
        </h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: C.muted, fontSize: 15 }}>
          You answered <strong style={{ color: C.navy }}>{score} out of {quizData.length}</strong> questions correctly.
        </p>
        {!passed && (
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: C.amber, fontSize: 14, fontStyle: "italic" }}>
            You have not passed yet. Review the key takeaways below and try the course again.
          </p>
        )}
      </div>

      <Card style={{ marginBottom: 16 }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, color: C.navy, textTransform: "uppercase", letterSpacing: 0.4, margin: "0 0 14px" }}>
          Key Takeaways
        </p>
        {[
          "Use a strong password: 12+ characters, letters, numbers, and symbols.",
          "Never share your password with anyone.",
          "Watch for warning signs in emails: urgency, spelling errors, strange addresses.",
          "Do not click links in messages that feel wrong. Check with a supervisor.",
          "Protect your personal information — only share it on secure websites.",
        ].map((pt, i) => (
          <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
            <span style={{ color: C.teal, fontWeight: 700, fontSize: 16, marginTop: 1 }}>✓</span>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.text, lineHeight: 1.5 }}>{pt}</span>
          </div>
        ))}
      </Card>

      <Card style={{ marginBottom: 16 }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, color: C.navy, textTransform: "uppercase", letterSpacing: 0.4, margin: "0 0 14px" }}>
          Glossary
        </p>
        {glossary.map((g, i) => (
          <div key={i} style={{ marginBottom: 10, paddingBottom: 10, borderBottom: i < glossary.length - 1 ? `1px solid ${C.border}` : "none" }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700, color: C.teal }}>{g.term}:</span>{" "}
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.text }}>{g.def}</span>
          </div>
        ))}
      </Card>

      <Card style={{ background: C.amberLight, border: `1.5px solid ${C.amber}55` }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, color: "#92400E", margin: "0 0 8px" }}>
          Next Steps
        </p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#92400E", margin: 0 }}>
          Talk to your supervisor about your organization's password policy. Ask if there is a system to report suspicious emails at your workplace.
        </p>
      </Card>

      <Card style={{ marginTop: 14, background: `${C.teal}08`, border: `1.5px solid ${C.teal}33` }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: C.muted, margin: 0, fontStyle: "italic" }}>
          [DESIGN NOTE: Add certificate of completion with learner name field if LMS supports it. Include a print/download option. Consider offering this course in Spanish, Somali, Arabic, Vietnamese, and Amharic — flag all text blocks for translation. No text is embedded in images.]
        </p>
      </Card>

      <div style={{ marginTop: 20, textAlign: "center" }}>
        <button onClick={() => window.location.reload()} style={{ ...btnStyle("ghost"), fontSize: 13 }}>
          ↺ Restart the Course
        </button>
      </div>
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────────
export default function OnlineSafetyCourse() {
  const [screenIndex, setScreenIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState([undefined, undefined, undefined]);

  const total = screens.length;
  const current = screens[screenIndex];

  const next = () => setScreenIndex((i) => Math.min(i + 1, total - 1));
  const back = () => setScreenIndex((i) => Math.max(i - 1, 0));

  const handleAnswer = (qIdx, aIdx) => {
    const updated = [...quizAnswers];
    updated[qIdx] = aIdx;
    setQuizAnswers(updated);
  };

  const renderScreen = () => {
    switch (current.type) {
      case "welcome":
        return <WelcomeScreen onNext={next} />;
      case "objectives":
        return <ObjectivesScreen onBack={back} onNext={next} />;
      case "warmup":
        return <WarmupScreen onBack={back} onNext={next} />;
      case "content":
        return (
          <ContentScreen
            slide={contentSlides[screens.slice(0, screenIndex).filter((s) => s.type === "content").length]}
            onBack={back}
            onNext={next}
          />
        );
      case "scenario":
        return <ScenarioScreen onBack={back} onNext={next} />;
      case "quiz":
        return (
          <QuizScreen
            qIndex={current.qIndex}
            answers={quizAnswers}
            onAnswer={handleAnswer}
            onBack={back}
            onNext={next}
          />
        );
      case "summary":
        return <SummaryScreen answers={quizAnswers} onBack={back} />;
      default:
        return null;
    }
  };

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <div
        style={{
          minHeight: "100vh",
          background: C.bg,
          fontFamily: "'DM Sans', sans-serif",
          backgroundImage: `radial-gradient(circle at 80% 10%, ${C.teal}0A 0%, transparent 60%), radial-gradient(circle at 10% 90%, ${C.amber}0A 0%, transparent 50%)`,
        }}
      >
        <ProgressBar current={screenIndex + 1} total={total} />

        <div
          style={{
            maxWidth: 640,
            margin: "0 auto",
            padding: "0 20px 60px",
          }}
        >
          {renderScreen()}
        </div>
      </div>
    </>
  );
}
