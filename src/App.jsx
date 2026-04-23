import { useState, useEffect, useCallback } from "react";

const ADMIN_EMAIL = "vaxman14@gmail.com";

const initialState = {
  users: [
    {
      id: "admin-1",
      email: ADMIN_EMAIL,
      name: "Administrator",
      role: "admin",
      avatar: "AD",
      joinedAt: "2024-01-01",
    },
  ],
  posts: [
    {
      id: "p1",
      title: "Starting Over: Finding Yourself After Divorce",
      excerpt: "Divorce is one of life's most challenging transitions. Here's how to rediscover who you are and build a fulfilling new chapter.",
      content: "Divorce marks the end of one chapter and the beginning of another. While the pain is real, many survivors report that the experience ultimately led them to a deeper understanding of themselves and what they truly need to be happy...",
      author: "Admin",
      authorId: "admin-1",
      date: "2024-03-15",
      category: "Personal Growth",
      status: "approved",
      image: "🌱",
    },
    {
      id: "p2",
      title: "Co-Parenting Successfully: A Practical Guide",
      excerpt: "Putting your children first during and after divorce requires communication, boundaries, and consistency.",
      content: "The most important thing you can do for your children during a divorce is to keep them out of the conflict. Children thrive when both parents remain actively involved in their lives...",
      author: "Admin",
      authorId: "admin-1",
      date: "2024-03-10",
      category: "Co-Parenting",
      status: "approved",
      image: "👨‍👩‍👧",
    },
    {
      id: "p3",
      title: "Financial Planning After Divorce",
      excerpt: "Rebuilding your financial life after separation requires careful planning. Here are steps to get you started.",
      content: "One of the most immediate challenges after divorce is financial restructuring. From splitting assets to establishing new credit, understanding your financial landscape is crucial...",
      author: "Admin",
      authorId: "admin-1",
      date: "2024-03-05",
      category: "Finance",
      status: "approved",
      image: "💰",
    },
  ],
  questions: [
    {
      id: "q1",
      question: "How long does the divorce process typically take?",
      answer: "The timeline varies significantly depending on your location, whether the divorce is contested or uncontested, and the complexity of assets and custody arrangements. Uncontested divorces can take as little as 3-6 months, while contested divorces may take 1-3 years.",
      author: "Anonymous",
      authorId: null,
      date: "2024-03-14",
      category: "Legal",
      status: "approved",
      votes: 24,
    },
    {
      id: "q2",
      question: "How do I protect my credit during a divorce?",
      answer: "Monitor your credit reports regularly, close joint accounts when possible, open individual accounts, and ensure any joint debts are addressed in the divorce settlement. Consider consulting a financial advisor who specializes in divorce.",
      author: "Sarah M.",
      authorId: "user-2",
      date: "2024-03-12",
      category: "Finance",
      status: "approved",
      votes: 18,
    },
    {
      id: "q3",
      question: "What should I look for in a divorce attorney?",
      answer: "Look for an attorney who specializes in family law, has experience with cases similar to yours, communicates clearly, and whose fee structure is transparent. A good attorney should also discuss alternative dispute resolution methods like mediation.",
      author: "Anonymous",
      authorId: null,
      date: "2024-03-08",
      category: "Legal",
      status: "approved",
      votes: 31,
    },
  ],
  notifications: [
    {
      id: "n1",
      type: "system",
      message: "Welcome to mydivorceblog. You're not alone on this journey. 💜",
      date: "2024-03-15",
      read: false,
      userId: null,
    },
  ],
};

const categories = ["All", "Legal", "Finance", "Co-Parenting", "Personal Growth", "Emotional Support", "Housing"];

function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

function Avatar({ name, size = 36, color = "#8B6FE8" }) {
  const initials = name ? name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase() : "?";
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: color, display: "flex", alignItems: "center",
      justifyContent: "center", color: "#fff", fontWeight: 600,
      fontSize: size * 0.38, flexShrink: 0, fontFamily: "'Cormorant Garamond', serif",
    }}>{initials}</div>
  );
}

function Badge({ text, color = "#8B6FE8" }) {
  return (
    <span style={{
      background: color + "20", color, border: `1px solid ${color}40`,
      borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 600,
      letterSpacing: "0.04em", textTransform: "uppercase",
    }}>{text}</span>
  );
}

function Modal({ show, onClose, title, children }) {
  if (!show) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(15,10,30,0.6)",
      zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center",
      backdropFilter: "blur(4px)", padding: 20,
    }} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: "#fff", borderRadius: 20, padding: "32px 36px",
        width: "100%", maxWidth: 520, maxHeight: "90vh", overflowY: "auto",
        boxShadow: "0 32px 80px rgba(139,111,232,0.2)",
        border: "1px solid rgba(139,111,232,0.1)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 22, color: "#1a1230", fontFamily: "'Cormorant Garamond', serif" }}>{title}</h2>
          <button onClick={onClose} style={{
            background: "#f5f0ff", border: "none", borderRadius: "50%",
            width: 32, height: 32, cursor: "pointer", fontSize: 16, color: "#8B6FE8",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Toast({ toasts }) {
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 2000, display: "flex", flexDirection: "column", gap: 8 }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          background: t.type === "success" ? "#1a1230" : t.type === "error" ? "#c0392b" : "#8B6FE8",
          color: "#fff", borderRadius: 12, padding: "12px 20px",
          fontSize: 14, maxWidth: 320, boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
          animation: "slideIn 0.3s ease",
        }}>
          {t.message}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [state, setState] = useState(initialState);
  const [currentUser, setCurrentUser] = useState(null);
  const [page, setPage] = useState("home");
  const [modal, setModal] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [filterCategory, setFilterCategory] = useState("All");
  const [adminTab, setAdminTab] = useState("posts");
  const [mobileNav, setMobileNav] = useState(false);

  // Form states
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [blogForm, setBlogForm] = useState({ title: "", excerpt: "", content: "", category: "Personal Growth" });
  const [qaForm, setQaForm] = useState({ question: "", category: "Legal", anonymous: false });
  const [notifInput, setNotifInput] = useState("");

  const addToast = useCallback((message, type = "success") => {
    const id = generateId();
    setToasts(t => [...t, { id, message, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }, []);

  const addNotification = useCallback((message, userId = null) => {
    const notif = {
      id: generateId(),
      type: "system",
      message,
      date: new Date().toISOString().split("T")[0],
      read: false,
      userId,
    };
    setState(s => ({ ...s, notifications: [notif, ...s.notifications] }));
  }, []);

  const unreadCount = state.notifications.filter(n =>
    !n.read && (n.userId === null || n.userId === currentUser?.id)
  ).length;

  const myNotifications = state.notifications.filter(n =>
    n.userId === null || n.userId === currentUser?.id
  );

  function handleLogin(e) {
    e?.preventDefault();
    if (loginForm.email === ADMIN_EMAIL) {
      const admin = state.users.find(u => u.email === ADMIN_EMAIL);
      setCurrentUser(admin);
      addToast("Welcome back, Administrator!", "success");
      setModal(null);
      return;
    }
    const user = state.users.find(u => u.email === loginForm.email);
    if (user) {
      setCurrentUser(user);
      addToast(`Welcome back, ${user.name}!`);
      setModal(null);
    } else {
      addToast("No account found with that email.", "error");
    }
  }

  function handleRegister(e) {
    e?.preventDefault();
    if (registerForm.password !== registerForm.confirm) {
      addToast("Passwords do not match.", "error"); return;
    }
    if (state.users.find(u => u.email === registerForm.email)) {
      addToast("Email already registered.", "error"); return;
    }
    const newUser = {
      id: generateId(),
      email: registerForm.email,
      name: registerForm.name,
      role: registerForm.email === ADMIN_EMAIL ? "admin" : "user",
      avatar: registerForm.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase(),
      joinedAt: new Date().toISOString().split("T")[0],
    };
    setState(s => ({ ...s, users: [...s.users, newUser] }));
    setCurrentUser(newUser);
    addToast(`Welcome to mydivorceblog, ${registerForm.name}!`);
    addNotification(`New member joined: ${registerForm.name}`, "admin-1");
    setModal(null);
  }

  function handleSocialLogin(provider) {
    const mockUser = {
      id: generateId(),
      email: `user_${generateId()}@${provider.toLowerCase()}.com`,
      name: `${provider} User`,
      role: "user",
      avatar: provider[0],
      joinedAt: new Date().toISOString().split("T")[0],
      provider,
    };
    setState(s => ({ ...s, users: [...s.users, mockUser] }));
    setCurrentUser(mockUser);
    addToast(`Signed in with ${provider}!`);
    setModal(null);
  }

  function handleBlogSubmit(e) {
    e?.preventDefault();
    if (!currentUser) { setModal("login"); return; }
    const post = {
      id: generateId(),
      ...blogForm,
      author: currentUser.name,
      authorId: currentUser.id,
      date: new Date().toISOString().split("T")[0],
      status: currentUser.role === "admin" ? "approved" : "pending",
      image: ["🌱", "💫", "🦋", "🌊", "🔑", "🌟"][Math.floor(Math.random() * 6)],
    };
    setState(s => ({ ...s, posts: [post, ...s.posts] }));
    if (currentUser.role !== "admin") {
      addNotification(`New blog post pending review: "${blogForm.title}"`, "admin-1");
      addToast("Post submitted for review. Admin will approve shortly.");
    } else {
      addToast("Blog post published!");
    }
    setBlogForm({ title: "", excerpt: "", content: "", category: "Personal Growth" });
    setModal(null);
  }

  function handleQASubmit(e) {
    e?.preventDefault();
    const question = {
      id: generateId(),
      question: qaForm.question,
      answer: null,
      author: qaForm.anonymous ? "Anonymous" : (currentUser?.name || "Anonymous"),
      authorId: qaForm.anonymous ? null : currentUser?.id,
      date: new Date().toISOString().split("T")[0],
      category: qaForm.category,
      status: "pending",
      votes: 0,
    };
    setState(s => ({ ...s, questions: [question, ...s.questions] }));
    addNotification(`New question pending review: "${qaForm.question.slice(0, 50)}..."`, "admin-1");
    addToast("Question submitted for review!");
    setQaForm({ question: "", category: "Legal", anonymous: false });
    setModal(null);
  }

  function approvePost(id) {
    setState(s => ({ ...s, posts: s.posts.map(p => p.id === id ? { ...p, status: "approved" } : p) }));
    const post = state.posts.find(p => p.id === id);
    if (post?.authorId) {
      addNotification(`Your blog post "${post.title}" has been approved and published! 🎉`, post.authorId);
    }
    addToast("Post approved and published!");
  }

  function rejectPost(id) {
    setState(s => ({ ...s, posts: s.posts.map(p => p.id === id ? { ...p, status: "rejected" } : p) }));
    const post = state.posts.find(p => p.id === id);
    if (post?.authorId) {
      addNotification(`Your blog post "${post.title}" was not approved at this time.`, post.authorId);
    }
    addToast("Post rejected.");
  }

  function approveQuestion(id) {
    setState(s => ({ ...s, questions: s.questions.map(q => q.id === id ? { ...q, status: "approved" } : q) }));
    const q = state.questions.find(q => q.id === id);
    if (q?.authorId) {
      addNotification(`Your question has been approved and is now live! 🎉`, q.authorId);
    }
    addToast("Question approved!");
  }

  function answerQuestion(id, answer) {
    setState(s => ({ ...s, questions: s.questions.map(q => q.id === id ? { ...q, answer, status: "approved" } : q) }));
    const q = state.questions.find(q => q.id === id);
    if (q?.authorId) {
      addNotification(`Your question received an answer from the admin!`, q.authorId);
    }
    addToast("Answer published!");
  }

  function markNotificationsRead() {
    setState(s => ({
      ...s,
      notifications: s.notifications.map(n =>
        (n.userId === null || n.userId === currentUser?.id) ? { ...n, read: true } : n
      ),
    }));
  }

  function sendBroadcast() {
    if (!notifInput.trim()) return;
    addNotification(notifInput);
    setNotifInput("");
    addToast("Broadcast sent to all users!");
  }

  const approvedPosts = state.posts.filter(p => p.status === "approved");
  const approvedQuestions = state.questions.filter(q => q.status === "approved");
  const pendingPosts = state.posts.filter(p => p.status === "pending");
  const pendingQuestions = state.questions.filter(q => q.status === "pending");

  const filteredPosts = filterCategory === "All" ? approvedPosts : approvedPosts.filter(p => p.category === filterCategory);
  const filteredQuestions = filterCategory === "All" ? approvedQuestions : approvedQuestions.filter(q => q.category === filterCategory);

  const isAdmin = currentUser?.role === "admin";

  // Styles
  const S = {
    nav: {
      background: "rgba(255,255,255,0.97)", backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(139,111,232,0.1)",
      padding: "0 24px", height: 68,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      position: "sticky", top: 0, zIndex: 100,
      boxShadow: "0 2px 20px rgba(139,111,232,0.06)",
    },
    btn: (variant = "primary") => ({
      background: variant === "primary" ? "#8B6FE8" : variant === "ghost" ? "transparent" : "#f5f0ff",
      color: variant === "primary" ? "#fff" : "#8B6FE8",
      border: variant === "ghost" ? "1px solid rgba(139,111,232,0.25)" : "none",
      borderRadius: 12, padding: "9px 20px", cursor: "pointer",
      fontWeight: 600, fontSize: 14, transition: "all 0.2s",
      fontFamily: "inherit",
    }),
    input: {
      width: "100%", padding: "11px 14px", borderRadius: 10,
      border: "1.5px solid rgba(139,111,232,0.2)", fontSize: 14,
      outline: "none", background: "#faf9ff", boxSizing: "border-box",
      fontFamily: "inherit", color: "#1a1230",
    },
    card: {
      background: "#fff", borderRadius: 20, padding: "28px 32px",
      border: "1px solid rgba(139,111,232,0.1)",
      boxShadow: "0 4px 24px rgba(139,111,232,0.06)",
      transition: "transform 0.2s, box-shadow 0.2s",
    },
    section: {
      maxWidth: 1100, margin: "0 auto", padding: "64px 24px",
    },
    label: {
      display: "block", marginBottom: 6, fontSize: 13,
      fontWeight: 600, color: "#6b5a9e", letterSpacing: "0.02em",
    },
    h1: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, color: "#1a1230" },
    h2: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, color: "#1a1230" },
  };

  function NavBar() {
    return (
      <nav style={S.nav}>
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <div style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }} onClick={() => setPage("home")}>
            <span style={{ fontSize: 28 }}>🕊️</span>
            <span style={{ ...S.h1, fontSize: 22, margin: 0 }}>mydivorceblog</span>
          </div>
          <div style={{ display: "flex", gap: 4, "@media(max-width:600px)": { display: "none" } }}>
            {["home", "blog", "qa", ...(isAdmin ? ["admin"] : [])].map(p => (
              <button key={p} onClick={() => setPage(p)} style={{
                ...S.btn("ghost"),
                background: page === p ? "#f5f0ff" : "transparent",
                color: page === p ? "#8B6FE8" : "#5a4d7a",
                border: "none", padding: "8px 16px",
                borderRadius: 10, fontWeight: page === p ? 700 : 500,
                textTransform: "capitalize",
              }}>
                {p === "qa" ? "Q&A" : p === "admin" ? "⚙ Admin" : p}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {currentUser && (
            <button onClick={() => { setModal("notifications"); markNotificationsRead(); }} style={{
              ...S.btn("ghost"), position: "relative", padding: "8px 14px",
            }}>
              🔔
              {unreadCount > 0 && (
                <span style={{
                  position: "absolute", top: -4, right: -4, background: "#e74c3c",
                  color: "#fff", borderRadius: "50%", width: 18, height: 18,
                  fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center",
                }}>{unreadCount}</span>
              )}
            </button>
          )}
          {currentUser ? (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Avatar name={currentUser.name} size={36} color={isAdmin ? "#e74c3c" : "#8B6FE8"} />
              <span style={{ fontSize: 14, color: "#5a4d7a", fontWeight: 600 }}>{currentUser.name.split(" ")[0]}</span>
              <button onClick={() => { setCurrentUser(null); setPage("home"); addToast("Signed out successfully."); }} style={{ ...S.btn("ghost"), padding: "7px 14px", fontSize: 13 }}>Sign out</button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setModal("login")} style={{ ...S.btn("ghost"), padding: "8px 18px" }}>Sign in</button>
              <button onClick={() => setModal("register")} style={S.btn("primary")}>Join Free</button>
            </div>
          )}
        </div>
      </nav>
    );
  }

  function HomePage() {
    return (
      <div>
        {/* Hero */}
        <div style={{
          background: "linear-gradient(135deg, #1a1230 0%, #2d1f5e 50%, #3d2b80 100%)",
          minHeight: 520, display: "flex", alignItems: "center", justifyContent: "center",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", inset: 0, opacity: 0.04,
            backgroundImage: "radial-gradient(circle at 30% 40%, #8B6FE8 0%, transparent 60%), radial-gradient(circle at 70% 60%, #c9a7ff 0%, transparent 60%)",
          }} />
          <div style={{ textAlign: "center", padding: "80px 24px", position: "relative", maxWidth: 720 }}>
            <div style={{ fontSize: 52, marginBottom: 16 }}>🕊️</div>
            <h1 style={{ ...S.h1, fontSize: 54, color: "#fff", marginBottom: 20, lineHeight: 1.15 }}>
              You don't have to navigate this alone
            </h1>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 19, lineHeight: 1.7, marginBottom: 40 }}>
              mydivorceblog is a compassionate community offering guidance, resources, and support for every step of your journey through divorce and beyond.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => setPage("blog")} style={{ ...S.btn("primary"), padding: "14px 32px", fontSize: 16, borderRadius: 14 }}>
                Read Our Blog
              </button>
              <button onClick={() => setPage("qa")} style={{
                ...S.btn("ghost"), padding: "14px 32px", fontSize: 16, borderRadius: 14,
                border: "1.5px solid rgba(255,255,255,0.3)", color: "#fff",
              }}>
                Ask a Question
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ background: "#f9f7ff", borderBottom: "1px solid rgba(139,111,232,0.1)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 20 }}>
            {[
              { n: approvedPosts.length, label: "Articles Published" },
              { n: approvedQuestions.length, label: "Questions Answered" },
              { n: state.users.length, label: "Community Members" },
              { n: "24/7", label: "Community Support" },
            ].map(({ n, label }) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 36, fontWeight: 700, color: "#8B6FE8", fontFamily: "'Cormorant Garamond', serif" }}>{n}</div>
                <div style={{ fontSize: 14, color: "#8a7ab5", marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured posts */}
        <div style={S.section}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 36 }}>
            <h2 style={{ ...S.h2, fontSize: 36, margin: 0 }}>Recent Articles</h2>
            <button onClick={() => setPage("blog")} style={{ ...S.btn("ghost"), fontSize: 13 }}>View all →</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {approvedPosts.slice(0, 3).map(post => (
              <div key={post.id} style={{ ...S.card, cursor: "pointer" }}
                onClick={() => { setSelectedPost(post); setModal("viewPost"); }}>
                <div style={{ fontSize: 44, marginBottom: 16 }}>{post.image}</div>
                <Badge text={post.category} />
                <h3 style={{ ...S.h2, fontSize: 20, margin: "12px 0 10px", lineHeight: 1.3 }}>{post.title}</h3>
                <p style={{ color: "#7a6b9a", fontSize: 14, lineHeight: 1.6, marginBottom: 16 }}>{post.excerpt}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 16, borderTop: "1px solid rgba(139,111,232,0.1)" }}>
                  <Avatar name={post.author} size={28} />
                  <span style={{ fontSize: 13, color: "#9a8bc0" }}>{post.author} · {post.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Topics */}
        <div style={{ background: "#f9f7ff", borderTop: "1px solid rgba(139,111,232,0.08)" }}>
          <div style={S.section}>
            <h2 style={{ ...S.h2, fontSize: 36, marginBottom: 12 }}>Resources & Support</h2>
            <p style={{ color: "#7a6b9a", marginBottom: 36, fontSize: 16 }}>Find guidance on every aspect of your journey</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
              {[
                { icon: "⚖️", title: "Legal Guidance", desc: "Understanding your rights and options" },
                { icon: "💰", title: "Financial Planning", desc: "Protecting and rebuilding your finances" },
                { icon: "👨‍👩‍👧", title: "Co-Parenting", desc: "Putting your children first" },
                { icon: "💙", title: "Emotional Support", desc: "Processing grief and finding healing" },
                { icon: "🏠", title: "Housing Help", desc: "Navigating living arrangements" },
                { icon: "🌱", title: "New Beginnings", desc: "Building your post-divorce life" },
              ].map(item => (
                <div key={item.title} style={{ ...S.card, padding: "24px 22px", textAlign: "center", cursor: "pointer" }}
                  onClick={() => { setFilterCategory(item.title.split(" ")[0]); setPage("blog"); }}>
                  <div style={{ fontSize: 34, marginBottom: 12 }}>{item.icon}</div>
                  <h3 style={{ ...S.h2, fontSize: 16, margin: "0 0 8px" }}>{item.title}</h3>
                  <p style={{ fontSize: 13, color: "#8a7ab5", margin: 0, lineHeight: 1.5 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        {!currentUser && (
          <div style={{ ...S.section, textAlign: "center" }}>
            <div style={{ ...S.card, maxWidth: 600, margin: "0 auto", background: "linear-gradient(135deg, #8B6FE8 0%, #6a4fd4 100%)", border: "none" }}>
              <h2 style={{ ...S.h2, color: "#fff", fontSize: 30, margin: "0 0 12px" }}>Join Our Community</h2>
              <p style={{ color: "rgba(255,255,255,0.8)", marginBottom: 24, fontSize: 15 }}>
                Create a free account to ask questions, share your story, and connect with others on the same path.
              </p>
              <button onClick={() => setModal("register")} style={{
                background: "#fff", color: "#8B6FE8", border: "none",
                borderRadius: 12, padding: "12px 32px", fontWeight: 700, fontSize: 15, cursor: "pointer",
              }}>Create Free Account</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  function BlogPage() {
    return (
      <div style={S.section}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 12 }}>
          <div>
            <h1 style={{ ...S.h1, fontSize: 42, margin: 0 }}>Blog</h1>
            <p style={{ color: "#8a7ab5", marginTop: 8, fontSize: 16 }}>Stories, advice, and insights from our community</p>
          </div>
          {currentUser && (
            <button onClick={() => setModal("newPost")} style={{ ...S.btn("primary"), padding: "11px 24px" }}>
              + Write a Post
            </button>
          )}
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 36, marginTop: 24 }}>
          {categories.map(c => (
            <button key={c} onClick={() => setFilterCategory(c)} style={{
              ...S.btn(filterCategory === c ? "primary" : "ghost"),
              padding: "7px 16px", fontSize: 13, borderRadius: 20,
              border: filterCategory === c ? "none" : "1px solid rgba(139,111,232,0.2)",
            }}>{c}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
          {filteredPosts.length ? filteredPosts.map(post => (
            <div key={post.id} style={{ ...S.card, cursor: "pointer" }}
              onClick={() => { setSelectedPost(post); setModal("viewPost"); }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <span style={{ fontSize: 42 }}>{post.image}</span>
                <Badge text={post.category} />
              </div>
              <h3 style={{ ...S.h2, fontSize: 20, margin: "0 0 10px", lineHeight: 1.35 }}>{post.title}</h3>
              <p style={{ color: "#7a6b9a", fontSize: 14, lineHeight: 1.65, marginBottom: 20 }}>{post.excerpt}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 16, borderTop: "1px solid rgba(139,111,232,0.1)" }}>
                <Avatar name={post.author} size={30} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#4a3d6e" }}>{post.author}</div>
                  <div style={{ fontSize: 12, color: "#9a8bc0" }}>{post.date}</div>
                </div>
              </div>
            </div>
          )) : (
            <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "60px 0", color: "#9a8bc0" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>📝</div>
              <p style={{ fontSize: 16 }}>No posts in this category yet.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  function QAPage() {
    const [answerInputs, setAnswerInputs] = useState({});
    return (
      <div style={S.section}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 12 }}>
          <div>
            <h1 style={{ ...S.h1, fontSize: 42, margin: 0 }}>Q&A</h1>
            <p style={{ color: "#8a7ab5", marginTop: 8, fontSize: 16 }}>Questions answered by our community and experts</p>
          </div>
          <button onClick={() => { if (!currentUser) setModal("login"); else setModal("newQuestion"); }} style={{ ...S.btn("primary"), padding: "11px 24px" }}>
            + Ask a Question
          </button>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 36, marginTop: 24 }}>
          {categories.map(c => (
            <button key={c} onClick={() => setFilterCategory(c)} style={{
              ...S.btn(filterCategory === c ? "primary" : "ghost"),
              padding: "7px 16px", fontSize: 13, borderRadius: 20,
              border: filterCategory === c ? "none" : "1px solid rgba(139,111,232,0.2)",
            }}>{c}</button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {filteredQuestions.length ? filteredQuestions.map(q => (
            <div key={q.id} style={S.card}>
              <div style={{ display: "flex", gap: 16 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, minWidth: 40 }}>
                  <button onClick={() => setState(s => ({ ...s, questions: s.questions.map(x => x.id === q.id ? { ...x, votes: x.votes + 1 } : x) }))} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "#8B6FE8" }}>▲</button>
                  <span style={{ fontSize: 16, fontWeight: 700, color: "#4a3d6e" }}>{q.votes}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, flexWrap: "wrap", gap: 8 }}>
                    <h3 style={{ ...S.h2, fontSize: 18, margin: 0, flex: 1 }}>{q.question}</h3>
                    <Badge text={q.category} />
                  </div>
                  {q.answer && (
                    <div style={{ background: "#f5f0ff", borderRadius: 12, padding: "14px 18px", marginTop: 12, marginBottom: 10, borderLeft: "3px solid #8B6FE8" }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#8B6FE8", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Admin Answer</div>
                      <p style={{ margin: 0, fontSize: 14, color: "#4a3d6e", lineHeight: 1.65 }}>{q.answer}</p>
                    </div>
                  )}
                  {isAdmin && !q.answer && (
                    <div style={{ marginTop: 12 }}>
                      <textarea
                        placeholder="Write your answer..."
                        value={answerInputs[q.id] || ""}
                        onChange={e => setAnswerInputs(a => ({ ...a, [q.id]: e.target.value }))}
                        style={{ ...S.input, minHeight: 80, resize: "vertical" }}
                      />
                      <button onClick={() => { answerQuestion(q.id, answerInputs[q.id]); setAnswerInputs(a => ({ ...a, [q.id]: "" })); }}
                        style={{ ...S.btn("primary"), marginTop: 8, padding: "8px 20px", fontSize: 13 }}>
                        Publish Answer
                      </button>
                    </div>
                  )}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12 }}>
                    <Avatar name={q.author} size={24} />
                    <span style={{ fontSize: 12, color: "#9a8bc0" }}>{q.author} · {q.date}</span>
                    {!q.answer && <span style={{ fontSize: 12, color: "#d4a017", marginLeft: "auto" }}>⏳ Awaiting answer</span>}
                  </div>
                </div>
              </div>
            </div>
          )) : (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#9a8bc0" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>❓</div>
              <p style={{ fontSize: 16 }}>No questions yet in this category.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  function AdminPage() {
    if (!isAdmin) return <div style={{ ...S.section, textAlign: "center", color: "#9a8bc0" }}>Access denied.</div>;
    return (
      <div style={S.section}>
        <h1 style={{ ...S.h1, fontSize: 42, marginBottom: 8 }}>Admin Panel</h1>
        <p style={{ color: "#8a7ab5", marginBottom: 36, fontSize: 16 }}>Manage content, users, and communications</p>

        {/* Broadcast */}
        <div style={{ ...S.card, marginBottom: 32, background: "linear-gradient(135deg, #1a1230 0%, #2d1f5e 100%)", border: "none" }}>
          <h3 style={{ ...S.h2, color: "#fff", margin: "0 0 16px", fontSize: 20 }}>📣 Broadcast Notification</h3>
          <div style={{ display: "flex", gap: 12 }}>
            <input value={notifInput} onChange={e => setNotifInput(e.target.value)}
              placeholder="Send a message to all users..."
              style={{ ...S.input, flex: 1, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff" }}
              onKeyDown={e => e.key === "Enter" && sendBroadcast()}
            />
            <button onClick={sendBroadcast} style={{ ...S.btn("primary"), background: "#8B6FE8", whiteSpace: "nowrap" }}>Send Broadcast</button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 28, borderBottom: "1px solid rgba(139,111,232,0.12)", paddingBottom: 16 }}>
          {[
            { key: "posts", label: `📝 Blog Posts`, count: pendingPosts.length },
            { key: "questions", label: `❓ Questions`, count: pendingQuestions.length },
            { key: "users", label: `👥 Users`, count: state.users.length },
            { key: "allposts", label: `All Posts`, count: state.posts.length },
          ].map(tab => (
            <button key={tab.key} onClick={() => setAdminTab(tab.key)} style={{
              ...S.btn(adminTab === tab.key ? "primary" : "ghost"),
              padding: "9px 18px", fontSize: 14, position: "relative",
            }}>
              {tab.label}
              {tab.count > 0 && adminTab !== tab.key && (
                <span style={{ marginLeft: 6, background: "#e74c3c", color: "#fff", borderRadius: 20, padding: "1px 7px", fontSize: 11 }}>{tab.count}</span>
              )}
            </button>
          ))}
        </div>

        {adminTab === "posts" && (
          <div>
            <h3 style={{ ...S.h2, fontSize: 22, marginBottom: 20 }}>
              Pending Blog Posts {pendingPosts.length > 0 && <span style={{ color: "#e74c3c" }}>({pendingPosts.length})</span>}
            </h3>
            {pendingPosts.length === 0 ? (
              <div style={{ ...S.card, textAlign: "center", color: "#9a8bc0", padding: "40px" }}>
                <div style={{ fontSize: 40 }}>✅</div>
                <p>No pending posts!</p>
              </div>
            ) : pendingPosts.map(post => (
              <div key={post.id} style={{ ...S.card, marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
                      <h3 style={{ ...S.h2, fontSize: 18, margin: 0 }}>{post.title}</h3>
                      <Badge text={post.category} />
                    </div>
                    <p style={{ color: "#7a6b9a", fontSize: 14, margin: "0 0 10px" }}>{post.excerpt}</p>
                    <span style={{ fontSize: 12, color: "#9a8bc0" }}>By {post.author} · {post.date}</span>
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button onClick={() => approvePost(post.id)} style={{ ...S.btn("primary"), padding: "8px 20px", background: "#27ae60" }}>✓ Approve</button>
                    <button onClick={() => rejectPost(post.id)} style={{ ...S.btn("primary"), padding: "8px 20px", background: "#e74c3c" }}>✗ Reject</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {adminTab === "questions" && (
          <div>
            <h3 style={{ ...S.h2, fontSize: 22, marginBottom: 20 }}>
              Pending Questions {pendingQuestions.length > 0 && <span style={{ color: "#e74c3c" }}>({pendingQuestions.length})</span>}
            </h3>
            {pendingQuestions.length === 0 ? (
              <div style={{ ...S.card, textAlign: "center", color: "#9a8bc0", padding: "40px" }}>
                <div style={{ fontSize: 40 }}>✅</div>
                <p>No pending questions!</p>
              </div>
            ) : pendingQuestions.map(q => (
              <div key={q.id} style={{ ...S.card, marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
                      <h3 style={{ ...S.h2, fontSize: 17, margin: 0 }}>{q.question}</h3>
                      <Badge text={q.category} />
                    </div>
                    <span style={{ fontSize: 12, color: "#9a8bc0" }}>By {q.author} · {q.date}</span>
                  </div>
                  <button onClick={() => approveQuestion(q.id)} style={{ ...S.btn("primary"), padding: "8px 20px", background: "#27ae60" }}>✓ Approve</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {adminTab === "users" && (
          <div>
            <h3 style={{ ...S.h2, fontSize: 22, marginBottom: 20 }}>All Users ({state.users.length})</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
              {state.users.map(u => (
                <div key={u.id} style={{ ...S.card, display: "flex", alignItems: "center", gap: 16 }}>
                  <Avatar name={u.name} size={44} color={u.role === "admin" ? "#e74c3c" : "#8B6FE8"} />
                  <div>
                    <div style={{ fontWeight: 600, color: "#1a1230", fontSize: 15 }}>{u.name}</div>
                    <div style={{ fontSize: 13, color: "#9a8bc0" }}>{u.email}</div>
                    <div style={{ marginTop: 6 }}>
                      <Badge text={u.role} color={u.role === "admin" ? "#e74c3c" : "#8B6FE8"} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {adminTab === "allposts" && (
          <div>
            <h3 style={{ ...S.h2, fontSize: 22, marginBottom: 20 }}>All Posts ({state.posts.length})</h3>
            {state.posts.map(post => (
              <div key={post.id} style={{ ...S.card, marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <h4 style={{ margin: "0 0 6px", ...S.h2, fontSize: 16 }}>{post.title}</h4>
                  <span style={{ fontSize: 13, color: "#9a8bc0" }}>{post.author} · {post.date}</span>
                </div>
                <Badge text={post.status} color={post.status === "approved" ? "#27ae60" : post.status === "pending" ? "#d4a017" : "#e74c3c"} />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Form components
  function LoginForm() {
    return (
      <div>
        <div style={{ display: "flex", gap: 10, marginBottom: 20, flexDirection: "column" }}>
          {[
            { provider: "Google", color: "#DB4437", icon: "G" },
            { provider: "Apple", color: "#000", icon: "🍎" },
            { provider: "Facebook", color: "#1877F2", icon: "f" },
          ].map(({ provider, color, icon }) => (
            <button key={provider} onClick={() => handleSocialLogin(provider)} style={{
              background: color, color: "#fff", border: "none", borderRadius: 12,
              padding: "11px 20px", cursor: "pointer", fontWeight: 600, fontSize: 14,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            }}>
              <span style={{ fontSize: 16 }}>{icon}</span>
              Continue with {provider}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <div style={{ flex: 1, height: 1, background: "rgba(139,111,232,0.2)" }} />
          <span style={{ fontSize: 13, color: "#9a8bc0" }}>or sign in with email</span>
          <div style={{ flex: 1, height: 1, background: "rgba(139,111,232,0.2)" }} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={S.label}>Email Address</label>
          <input style={S.input} type="email" placeholder="you@example.com" value={loginForm.email}
            onChange={e => setLoginForm(f => ({ ...f, email: e.target.value }))} />
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={S.label}>Password</label>
          <input style={S.input} type="password" placeholder="••••••••" value={loginForm.password}
            onChange={e => setLoginForm(f => ({ ...f, password: e.target.value }))}
            onKeyDown={e => e.key === "Enter" && handleLogin()} />
        </div>
        <button onClick={handleLogin} style={{ ...S.btn("primary"), width: "100%", padding: "12px", fontSize: 15 }}>
          Sign In
        </button>
        <p style={{ textAlign: "center", marginTop: 16, fontSize: 14, color: "#9a8bc0" }}>
          No account?{" "}
          <span style={{ color: "#8B6FE8", cursor: "pointer", fontWeight: 600 }} onClick={() => setModal("register")}>
            Create one free
          </span>
        </p>
        <p style={{ textAlign: "center", fontSize: 12, color: "#c0b0e0", marginTop: 8 }}>
          Admin: use {ADMIN_EMAIL} to sign in as administrator
        </p>
      </div>
    );
  }

  function RegisterForm() {
    return (
      <div>
        <div style={{ display: "flex", gap: 10, marginBottom: 20, flexDirection: "column" }}>
          {[
            { provider: "Google", color: "#DB4437" },
            { provider: "Apple", color: "#000" },
            { provider: "Facebook", color: "#1877F2" },
          ].map(({ provider, color }) => (
            <button key={provider} onClick={() => handleSocialLogin(provider)} style={{
              background: color, color: "#fff", border: "none", borderRadius: 12,
              padding: "11px 20px", cursor: "pointer", fontWeight: 600, fontSize: 14,
            }}>
              Continue with {provider}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <div style={{ flex: 1, height: 1, background: "rgba(139,111,232,0.2)" }} />
          <span style={{ fontSize: 13, color: "#9a8bc0" }}>or register with email</span>
          <div style={{ flex: 1, height: 1, background: "rgba(139,111,232,0.2)" }} />
        </div>
        {[
          { key: "name", label: "Full Name", type: "text", placeholder: "Your name" },
          { key: "email", label: "Email Address", type: "email", placeholder: "you@example.com" },
          { key: "password", label: "Password", type: "password", placeholder: "Min. 8 characters" },
          { key: "confirm", label: "Confirm Password", type: "password", placeholder: "Repeat password" },
        ].map(f => (
          <div key={f.key} style={{ marginBottom: 16 }}>
            <label style={S.label}>{f.label}</label>
            <input style={S.input} type={f.type} placeholder={f.placeholder}
              value={registerForm[f.key]}
              onChange={e => setRegisterForm(r => ({ ...r, [f.key]: e.target.value }))} />
          </div>
        ))}
        <button onClick={handleRegister} style={{ ...S.btn("primary"), width: "100%", padding: "12px", fontSize: 15, marginTop: 4 }}>
          Create Account
        </button>
        <p style={{ textAlign: "center", marginTop: 14, fontSize: 14, color: "#9a8bc0" }}>
          Already a member?{" "}
          <span style={{ color: "#8B6FE8", cursor: "pointer", fontWeight: 600 }} onClick={() => setModal("login")}>
            Sign in
          </span>
        </p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#faf9ff", fontFamily: "'Lato', 'Helvetica Neue', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Lato:wght@400;600;700&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        @keyframes slideIn { from { transform: translateX(100px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        button:hover { opacity: 0.88; }
        input:focus, textarea:focus, select:focus { border-color: #8B6FE8 !important; box-shadow: 0 0 0 3px rgba(139,111,232,0.12); }
      `}</style>

      <NavBar />

      {page === "home" && <HomePage />}
      {page === "blog" && <BlogPage />}
      {page === "qa" && <QAPage />}
      {page === "admin" && <AdminPage />}

      {/* View Post Modal */}
      <Modal show={modal === "viewPost"} onClose={() => setModal(null)} title="">
        {selectedPost && (
          <div>
            <div style={{ fontSize: 56, textAlign: "center", marginBottom: 16 }}>{selectedPost.image}</div>
            <div style={{ marginBottom: 12 }}><Badge text={selectedPost.category} /></div>
            <h2 style={{ ...S.h2, fontSize: 26, margin: "0 0 16px" }}>{selectedPost.title}</h2>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, paddingBottom: 20, borderBottom: "1px solid rgba(139,111,232,0.1)" }}>
              <Avatar name={selectedPost.author} size={36} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#4a3d6e" }}>{selectedPost.author}</div>
                <div style={{ fontSize: 13, color: "#9a8bc0" }}>{selectedPost.date}</div>
              </div>
            </div>
            <p style={{ color: "#5a4d7a", lineHeight: 1.8, fontSize: 15 }}>{selectedPost.content}</p>
          </div>
        )}
      </Modal>

      {/* Login Modal */}
      <Modal show={modal === "login"} onClose={() => setModal(null)} title="Welcome back">
        <LoginForm />
      </Modal>

      {/* Register Modal */}
      <Modal show={modal === "register"} onClose={() => setModal(null)} title="Join mydivorceblog 💜">
        <RegisterForm />
      </Modal>

      {/* New Post Modal */}
      <Modal show={modal === "newPost"} onClose={() => setModal(null)} title="Write a Blog Post">
        <div>
          <div style={{ background: "#fffbea", border: "1px solid #f0d060", borderRadius: 10, padding: "10px 14px", marginBottom: 20, fontSize: 13, color: "#856a00" }}>
            📋 Your post will be reviewed by the administrator before publishing.
          </div>
          {[
            { key: "title", label: "Post Title", type: "input", placeholder: "Give your post a compelling title" },
            { key: "excerpt", label: "Short Excerpt", type: "textarea", placeholder: "A brief summary (shown in listings)" },
            { key: "content", label: "Full Content", type: "textarea", placeholder: "Write your story, advice, or thoughts..." },
          ].map(f => (
            <div key={f.key} style={{ marginBottom: 16 }}>
              <label style={S.label}>{f.label}</label>
              {f.type === "input" ? (
                <input style={S.input} placeholder={f.placeholder} value={blogForm[f.key]}
                  onChange={e => setBlogForm(b => ({ ...b, [f.key]: e.target.value }))} />
              ) : (
                <textarea style={{ ...S.input, minHeight: f.key === "content" ? 120 : 70, resize: "vertical" }}
                  placeholder={f.placeholder} value={blogForm[f.key]}
                  onChange={e => setBlogForm(b => ({ ...b, [f.key]: e.target.value }))} />
              )}
            </div>
          ))}
          <div style={{ marginBottom: 24 }}>
            <label style={S.label}>Category</label>
            <select style={{ ...S.input }} value={blogForm.category}
              onChange={e => setBlogForm(b => ({ ...b, category: e.target.value }))}>
              {categories.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <button onClick={handleBlogSubmit} style={{ ...S.btn("primary"), width: "100%", padding: "12px", fontSize: 15 }}>
            Submit for Review
          </button>
        </div>
      </Modal>

      {/* New Question Modal */}
      <Modal show={modal === "newQuestion"} onClose={() => setModal(null)} title="Ask a Question">
        <div>
          <div style={{ background: "#fffbea", border: "1px solid #f0d060", borderRadius: 10, padding: "10px 14px", marginBottom: 20, fontSize: 13, color: "#856a00" }}>
            📋 Your question will be reviewed by the administrator before publishing.
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={S.label}>Your Question</label>
            <textarea style={{ ...S.input, minHeight: 100, resize: "vertical" }}
              placeholder="What would you like to know? Be as specific as possible..."
              value={qaForm.question}
              onChange={e => setQaForm(f => ({ ...f, question: e.target.value }))} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={S.label}>Category</label>
            <select style={{ ...S.input }} value={qaForm.category}
              onChange={e => setQaForm(f => ({ ...f, category: e.target.value }))}>
              {categories.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ marginBottom: 24, display: "flex", alignItems: "center", gap: 10 }}>
            <input type="checkbox" id="anon" checked={qaForm.anonymous}
              onChange={e => setQaForm(f => ({ ...f, anonymous: e.target.checked }))}
              style={{ width: 18, height: 18, cursor: "pointer" }} />
            <label htmlFor="anon" style={{ fontSize: 14, color: "#5a4d7a", cursor: "pointer" }}>
              Post anonymously
            </label>
          </div>
          <button onClick={handleQASubmit} style={{ ...S.btn("primary"), width: "100%", padding: "12px", fontSize: 15 }}>
            Submit Question
          </button>
        </div>
      </Modal>

      {/* Notifications Modal */}
      <Modal show={modal === "notifications"} onClose={() => setModal(null)} title="Notifications">
        {myNotifications.length === 0 ? (
          <div style={{ textAlign: "center", color: "#9a8bc0", padding: "30px 0" }}>
            <div style={{ fontSize: 40 }}>🔔</div>
            <p>No notifications yet</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {myNotifications.map(n => (
              <div key={n.id} style={{
                ...S.card, padding: "14px 18px",
                background: n.read ? "#faf9ff" : "#f5f0ff",
                borderLeft: n.read ? "none" : "3px solid #8B6FE8",
              }}>
                <p style={{ margin: 0, fontSize: 14, color: "#4a3d6e", lineHeight: 1.6 }}>{n.message}</p>
                <span style={{ fontSize: 12, color: "#9a8bc0", marginTop: 6, display: "block" }}>{n.date}</span>
              </div>
            ))}
          </div>
        )}
      </Modal>

      <Toast toasts={toasts} />

      {/* Footer */}
      <footer style={{
        background: "#1a1230", color: "rgba(255,255,255,0.6)",
        padding: "48px 24px 32px", marginTop: 80,
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 32, marginBottom: 40 }}>
            <div style={{ maxWidth: 280 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <span style={{ fontSize: 28 }}>🕊️</span>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: "#fff", fontWeight: 700 }}>mydivorceblog</span>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.7, margin: 0 }}>A compassionate community supporting you through every step of life's most challenging transitions.</p>
            </div>
            <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
              <div>
                <h4 style={{ color: "#fff", fontSize: 14, fontWeight: 700, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.08em" }}>Navigate</h4>
                {["home", "blog", "qa"].map(p => (
                  <div key={p} style={{ marginBottom: 10 }}>
                    <span onClick={() => setPage(p)} style={{ cursor: "pointer", fontSize: 14, textTransform: "capitalize" }}
                      onMouseEnter={e => e.target.style.color = "#fff"} onMouseLeave={e => e.target.style.color = ""}>
                      {p === "qa" ? "Q&A" : p.charAt(0).toUpperCase() + p.slice(1)}
                    </span>
                  </div>
                ))}
              </div>
              <div>
                <h4 style={{ color: "#fff", fontSize: 14, fontWeight: 700, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.08em" }}>Account</h4>
                {[
                  { label: "Sign In", action: () => setModal("login") },
                  { label: "Register", action: () => setModal("register") },
                ].map(item => (
                  <div key={item.label} style={{ marginBottom: 10 }}>
                    <span onClick={item.action} style={{ cursor: "pointer", fontSize: 14 }}
                      onMouseEnter={e => e.target.style.color = "#fff"} onMouseLeave={e => e.target.style.color = ""}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <span style={{ fontSize: 13 }}>© 2024 mydivorceblog. All rights reserved.</span>
            <span style={{ fontSize: 13 }}>Made with 💜 for those who need it most</span>
          </div>
        </div>
      </footer>
    </div>
  );
}