// // import { useState, useEffect, useRef } from "react";

// // const NAV_LINKS = ["About", "Programs", "Career Tools", "Blogs", "Contact"];

// // const SERVICES = [
// //   { icon: "📄", title: "Resume Maker", desc: "Build an ATS-friendly resume that stands out to every recruiter.", accent: "#1B3A6B" },
// //   { icon: "🔔", title: "Job Alerts", desc: "Real-time career opportunities and scholarship notifications.", accent: "#C0392B" },
// //   { icon: "📱", title: "Career App", desc: "Access your full career roadmap anytime, anywhere on mobile.", accent: "#1B3A6B" },
// //   { icon: "⚡", title: "Crash Courses", desc: "Intensive short courses to master in-demand skills fast.", accent: "#C0392B" },
// //   { icon: "📚", title: "E-Material", desc: "Curated study material for every stage of your journey.", accent: "#1B3A6B" },
// //   { icon: "🎯", title: "E-Preparation", desc: "Smart mock tests and prep tools for competitive exams.", accent: "#C0392B" },
// //   { icon: "🧭", title: "Career Counseling", desc: "One-on-one sessions with verified expert career counselors.", accent: "#1B3A6B" },
// //   { icon: "🪪", title: "E-Access Card", desc: "Your digital pass to all OYS resources and events.", accent: "#C0392B" },
// // ];

// // const TESTIMONIALS = [
// //   { name: "Priya Sharma", role: "Engineering Student", quote: "OYS completely transformed my career outlook. The counseling sessions were genuinely life-changing.", initials: "PS" },
// //   { name: "Rahul Verma", role: "MBA Graduate", quote: "The resume maker and crash courses helped me land my dream job within 3 months of graduation.", initials: "RV" },
// //   { name: "Ananya Reddy", role: "Class 12 Student", quote: "The competitions boosted my confidence and the certificates made my college applications shine.", initials: "AR" },
// //   { name: "Kiran Patel", role: "Working Professional", quote: "The e-material library is incredible. Updated content, expert-curated resources — absolutely worth it!", initials: "KP" },
// //   { name: "Meera Nair", role: "College Graduate", quote: "OYS career counseling helped me discover my passion for product management. Truly life-changing.", initials: "MN" },
// // ];

// // const STATS = [
// //   { num: "200+", label: "Courses" },
// //   { num: "50+", label: "Expert Mentors" },
// //   { num: "10K+", label: "Students Helped" },
// //   { num: "98%", label: "Success Rate" },
// // ];

// // // ─── AUTH MODAL ───────────────────────────────────────────────────────────────
// // function AuthModal({ mode, onClose }) {
// //   const [step, setStep] = useState("input"); // input | otp | password | done
// //   const [authMode, setAuthMode] = useState(mode); // register | login
// //   const [input, setInput] = useState("");
// //   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
// //   const [password, setPassword] = useState("");
// //   const [confirmPassword, setConfirmPassword] = useState("");
// //   const [error, setError] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const otpRefs = useRef([]);

// //   const isEmail = input.includes("@");

// //   const fakeDelay = (ms) => new Promise((res) => setTimeout(res, ms));

// //   const handleSendOtp = async () => {
// //     if (!input.trim()) { setError("Please enter your email or phone number."); return; }
// //     if (!isEmail && !/^\d{10}$/.test(input.replace(/\s/g, ""))) {
// //       setError("Enter a valid 10-digit phone number or email."); return;
// //     }
// //     setError(""); setLoading(true);
// //     await fakeDelay(1200);
// //     setLoading(false);
// //     setStep("otp");
// //   };

// //   const handleOtpChange = (val, idx) => {
// //     const digits = [...otp];
// //     digits[idx] = val.replace(/\D/, "").slice(-1);
// //     setOtp(digits);
// //     if (val && idx < 5) otpRefs.current[idx + 1]?.focus();
// //   };

// //   const handleOtpKeyDown = (e, idx) => {
// //     if (e.key === "Backspace" && !otp[idx] && idx > 0) otpRefs.current[idx - 1]?.focus();
// //   };

// //   const handleVerifyOtp = async () => {
// //     const code = otp.join("");
// //     if (code.length < 6) { setError("Enter the 6-digit OTP."); return; }
// //     setError(""); setLoading(true);
// //     await fakeDelay(1000);
// //     setLoading(false);
// //     if (authMode === "register") setStep("password");
// //     else setStep("done");
// //   };

// //   const handleSetPassword = async () => {
// //     if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
// //     if (authMode === "register" && password !== confirmPassword) { setError("Passwords do not match."); return; }
// //     setError(""); setLoading(true);
// //     await fakeDelay(1200);
// //     setLoading(false);
// //     setStep("done");
// //   };

// //   const handleOpenApp = () => {
// //     window.open("https://oys1-rn2w.vercel.app/", "_blank");
// //     onClose();
// //   };

// //   const S = styles;

// //   return (
// //     <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(10,20,45,0.7)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
// //       <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 20, width: "100%", maxWidth: 420, overflow: "hidden", boxShadow: "0 40px 80px rgba(0,0,0,0.3)" }}>
// //         {/* Header */}
// //         <div style={{ background: "linear-gradient(135deg, #0A1A3A, #1B3A6B)", padding: "28px 32px 24px", position: "relative" }}>
// //           <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "rgba(255,255,255,0.15)", border: "none", color: "#fff", width: 32, height: 32, borderRadius: "50%", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
// //           <div style={{ fontSize: 28, marginBottom: 8 }}>🎓</div>
// //           <h2 style={{ color: "#fff", fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 700, margin: 0 }}>
// //             {step === "done" ? "You're in!" : authMode === "register" ? "Create Account" : "Welcome Back"}
// //           </h2>
// //           <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 13, margin: "6px 0 0", fontFamily: "sans-serif" }}>
// //             {step === "input" && "Enter your email or phone to continue"}
// //             {step === "otp" && `OTP sent to ${input}`}
// //             {step === "password" && (authMode === "register" ? "Set a secure password" : "Enter your password")}
// //             {step === "done" && "Your account is ready. Welcome to OYS!"}
// //           </p>
// //           {/* Step dots */}
// //           {step !== "done" && (
// //             <div style={{ display: "flex", gap: 6, marginTop: 16 }}>
// //               {["input", "otp", "password"].map((s, i) => (
// //                 <div key={s} style={{ height: 3, flex: 1, borderRadius: 2, background: ["input", "otp", "password"].indexOf(step) >= i ? "#F7931E" : "rgba(255,255,255,0.25)", transition: "background 0.3s" }} />
// //               ))}
// //             </div>
// //           )}
// //         </div>

// //         {/* Body */}
// //         <div style={{ padding: "28px 32px 32px" }}>
// //           {error && <div style={{ background: "#fff5f5", border: "1px solid #fcc", color: "#c0392b", padding: "10px 14px", borderRadius: 10, fontSize: 13, marginBottom: 16, fontFamily: "sans-serif" }}>{error}</div>}

// //           {step === "input" && (
// //             <>
// //               <label style={S.label}>Email or Phone Number</label>
// //               <input style={S.input} placeholder="e.g. priya@gmail.com or 9876543210" value={input} onChange={e => { setInput(e.target.value); setError(""); }} onKeyDown={e => e.key === "Enter" && handleSendOtp()} autoFocus />
// //               <button style={{ ...S.btnPrimary, marginTop: 20, opacity: loading ? 0.7 : 1 }} onClick={handleSendOtp} disabled={loading}>
// //                 {loading ? "Sending OTP…" : "Send OTP →"}
// //               </button>
// //               <p style={S.switchText}>
// //                 {authMode === "register" ? "Already have an account? " : "Don't have an account? "}
// //                 <span onClick={() => { setAuthMode(authMode === "register" ? "login" : "register"); setError(""); }} style={S.switchLink}>
// //                   {authMode === "register" ? "Log in" : "Register"}
// //                 </span>
// //               </p>
// //             </>
// //           )}

// //           {step === "otp" && (
// //             <>
// //               <label style={S.label}>Enter 6-digit OTP</label>
// //               <div style={{ display: "flex", gap: 8, marginTop: 4, marginBottom: 8 }}>
// //                 {otp.map((d, i) => (
// //                   <input key={i} ref={el => otpRefs.current[i] = el} value={d} maxLength={1} onChange={e => handleOtpChange(e.target.value, i)} onKeyDown={e => handleOtpKeyDown(e, i)}
// //                     style={{ width: 48, height: 52, textAlign: "center", fontSize: 22, fontWeight: 700, fontFamily: "monospace", border: "2px solid", borderColor: d ? "#1B3A6B" : "#ddd", borderRadius: 10, outline: "none", color: "#1B3A6B" }} />
// //                 ))}
// //               </div>
// //               <p style={{ fontSize: 12, color: "#999", fontFamily: "sans-serif", marginBottom: 20 }}>Didn't receive it? <span style={S.switchLink} onClick={() => setOtp(["","","","","",""])}>Resend OTP</span></p>
// //               <button style={{ ...S.btnPrimary, opacity: loading ? 0.7 : 1 }} onClick={handleVerifyOtp} disabled={loading}>
// //                 {loading ? "Verifying…" : "Verify OTP →"}
// //               </button>
// //               <button style={S.btnGhost} onClick={() => { setStep("input"); setOtp(["","","","","",""]); setError(""); }}>← Back</button>
// //             </>
// //           )}

// //           {step === "password" && (
// //             <>
// //               <label style={S.label}>{authMode === "register" ? "Create Password" : "Enter Password"}</label>
// //               <input style={S.input} type="password" placeholder="Minimum 6 characters" value={password} onChange={e => { setPassword(e.target.value); setError(""); }} />
// //               {authMode === "register" && (
// //                 <>
// //                   <label style={{ ...S.label, marginTop: 14 }}>Confirm Password</label>
// //                   <input style={S.input} type="password" placeholder="Re-enter password" value={confirmPassword} onChange={e => { setConfirmPassword(e.target.value); setError(""); }} />
// //                 </>
// //               )}
// //               <button style={{ ...S.btnPrimary, marginTop: 20, opacity: loading ? 0.7 : 1 }} onClick={handleSetPassword} disabled={loading}>
// //                 {loading ? "Setting up…" : authMode === "register" ? "Create Account →" : "Log In →"}
// //               </button>
// //               <button style={S.btnGhost} onClick={() => { setStep("otp"); setPassword(""); setConfirmPassword(""); setError(""); }}>← Back</button>
// //             </>
// //           )}

// //           {step === "done" && (
// //             <div style={{ textAlign: "center", padding: "10px 0 0" }}>
// //               <div style={{ fontSize: 56, marginBottom: 12 }}>🎉</div>
// //               <p style={{ fontFamily: "sans-serif", color: "#444", lineHeight: 1.6, fontSize: 15, marginBottom: 28 }}>
// //                 {authMode === "register" ? "Your account has been created successfully. Click below to start your career journey." : "You're logged in. Your career dashboard awaits."}
// //               </p>
// //               <button style={S.btnPrimary} onClick={handleOpenApp}>Open My Dashboard →</button>
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // const styles = {
// //   label: { display: "block", fontSize: 13, fontWeight: 600, color: "#1B3A6B", marginBottom: 6, fontFamily: "sans-serif" },
// //   input: { width: "100%", padding: "12px 14px", border: "2px solid #e0e8f4", borderRadius: 10, fontSize: 14, fontFamily: "sans-serif", outline: "none", boxSizing: "border-box", color: "#1a1a2e", transition: "border-color 0.2s" },
// //   btnPrimary: { width: "100%", padding: "14px", background: "linear-gradient(135deg, #C0392B, #a93226)", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "sans-serif", letterSpacing: 0.3 },
// //   btnGhost: { width: "100%", padding: "12px", background: "transparent", color: "#888", border: "none", cursor: "pointer", fontFamily: "sans-serif", fontSize: 13, marginTop: 10 },
// //   switchText: { textAlign: "center", marginTop: 16, fontSize: 13, color: "#888", fontFamily: "sans-serif" },
// //   switchLink: { color: "#C0392B", fontWeight: 700, cursor: "pointer", textDecoration: "underline" },
// // };

// // // ─── MAIN APP ─────────────────────────────────────────────────────────────────
// // export default function App() {
// //   const [scrolled, setScrolled] = useState(false);
// //   const [authModal, setAuthModal] = useState(null); // null | "register" | "login"
// //   const [activeTestimonial, setActiveTestimonial] = useState(0);
// //   const [menuOpen, setMenuOpen] = useState(false);

// //   useEffect(() => {
// //     const fn = () => setScrolled(window.scrollY > 60);
// //     window.addEventListener("scroll", fn);
// //     return () => window.removeEventListener("scroll", fn);
// //   }, []);

// //   useEffect(() => {
// //     const t = setInterval(() => setActiveTestimonial(p => (p + 1) % TESTIMONIALS.length), 4500);
// //     return () => clearInterval(t);
// //   }, []);

// //   const navy = "#F5F5DC";
// //   const crimson = "#C0392B";
// //   const midnavy = "#F5F5DC";

// //   return (
// //     <div style={{ fontFamily: "'Georgia', serif", background: "#fff", overflowX: "hidden" }}>
// //       <style>{`
// //         @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
// //         * { margin: 0; padding: 0; box-sizing: border-box; }
// //         html { scroll-behavior: smooth; }

// //         @keyframes fadeUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
// //         @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
// //         @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
// //         @keyframes compassSpin { 0%{transform:rotate(-5deg)} 50%{transform:rotate(5deg)} 100%{transform:rotate(-5deg)} }
// //         @keyframes scaleIn { from{transform:scale(0.85);opacity:0} to{transform:scale(1);opacity:1} }
// //         @keyframes slideRight { from{transform:translateX(-20px);opacity:0} to{transform:translateX(0);opacity:1} }

// //         .nav-link {
// //           font-family: 'DM Sans', sans-serif;
// //           font-size: 14px;
// //           font-weight: 500;
// //           color: rgba(255,255,255,0.82);
// //           text-decoration: none;
// //           padding: 6px 0;
// //           position: relative;
// //           transition: color 0.25s;
// //         }
// //         .nav-link::after { content:''; position:absolute; bottom:0; left:0; width:0; height:2px; background:#F7931E; transition:width 0.25s; }
// //         .nav-link:hover { color:#fff; }
// //         .nav-link:hover::after { width:100%; }

// //         .nav-link-dark {
// //           font-family: 'DM Sans', sans-serif;
// //           font-size: 14px;
// //           font-weight: 500;
// //           color: #1B3A6B;
// //           text-decoration: none;
// //           padding: 6px 0;
// //           transition: color 0.25s;
// //         }
// //         .nav-link-dark:hover { color: #C0392B; }

// //         .svc-card { transition: transform 0.3s, box-shadow 0.3s; cursor:pointer; }
// //         .svc-card:hover { transform: translateY(-8px); box-shadow: 0 20px 40px rgba(10,26,58,0.12); }

// //         .btn-red {
// //           background: #C0392B;
// //           color: #fff;
// //           border: none;
// //           padding: 11px 26px;
// //           border-radius: 6px;
// //           font-family: 'DM Sans', sans-serif;
// //           font-weight: 600;
// //           font-size: 14px;
// //           cursor: pointer;
// //           transition: background 0.25s, transform 0.2s;
// //           letter-spacing: 0.3px;
// //         }
// //         .btn-red:hover { background:#a93226; transform:translateY(-1px); }

// //         .btn-outline-white {
// //           background: transparent;
// //           color: #fff;
// //           border: 2px solid rgba(255,255,255,0.5);
// //           padding: 10px 24px;
// //           border-radius: 6px;
// //           font-family: 'DM Sans', sans-serif;
// //           font-weight: 600;
// //           font-size: 14px;
// //           cursor: pointer;
// //           transition: all 0.25s;
// //         }
// //         .btn-outline-white:hover { border-color:#fff; background:rgba(255,255,255,0.08); }

// //         .btn-outline-navy {
// //           background: transparent;
// //           color: #1B3A6B;
// //           border: 2px solid #1B3A6B;
// //           padding: 10px 24px;
// //           border-radius: 6px;
// //           font-family: 'DM Sans', sans-serif;
// //           font-weight: 600;
// //           font-size: 14px;
// //           cursor: pointer;
// //           transition: all 0.25s;
// //         }
// //         .btn-outline-navy:hover { background:#1B3A6B; color:#fff; }

// //         .section-label {
// //           font-family: 'DM Sans', sans-serif;
// //           font-size: 11px;
// //           font-weight: 700;
// //           letter-spacing: 3px;
// //           text-transform: uppercase;
// //           color: #C0392B;
// //           margin-bottom: 10px;
// //           display: block;
// //         }

// //         @media (max-width: 768px) {
// //           .hero-grid { flex-direction: column !important; }
// //           .hero-right { display:none !important; }
// //           .services-grid { grid-template-columns: 1fr 1fr !important; }
// //           .testimonials-row { flex-direction: column !important; }
// //           .footer-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
// //           .about-grid { flex-direction: column !important; }
// //           .stats-row { grid-template-columns: 1fr 1fr !important; }
// //           .nav-desktop { display: none !important; }
// //         }
// //       `}</style>

// //       {authModal && <AuthModal mode={authModal} onClose={() => setAuthModal(null)} />}

// //       {/* ─── NAVBAR ─── */}
// //       <nav style={{
// //         position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
// //         background: scrolled ? "rgba(10,26,58,0.98)" : "linear-gradient(180deg, rgba(10,26,58,0.95) 0%, transparent 100%)",
// //         backdropFilter: scrolled ? "blur(16px)" : "none",
// //         borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none",
// //         transition: "all 0.35s ease",
// //         padding: "0 32px",
// //       }}>
// //         <div style={{ maxWidth: 1200, margin: "0 auto", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
// //           {/* Logo */}
// //           <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
// //             <div style={{ width: 38, height: 38, background: "linear-gradient(135deg, #C0392B, #e74c3c)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🎓</div>
// //             <div>
// //               <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 12, color: "#fff", letterSpacing: 1.5, lineHeight: 1 }}>OPERATION YUVA</div>
// //               <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 10, color: "rgba(247,147,30,0.9)", letterSpacing: 2.5 }}>SANKALP</div>
// //             </div>
// //           </div>

// //           {/* Nav links — desktop */}
// //           <div className="nav-desktop" style={{ display: "flex", gap: 32 }}>
// //             {NAV_LINKS.map(l => <a key={l} href="#" className="nav-link">{l}</a>)}
// //           </div>

// //           {/* Buttons */}
// //           <div style={{ display: "flex", gap: 10 }}>
// //             <button className="btn-outline-white" onClick={() => setAuthModal("login")}>Log In</button>
// //             <button className="btn-red" onClick={() => setAuthModal("register")}>Register Free</button>
// //           </div>
// //         </div>
// //       </nav>

// //       {/* ─── HERO ─── */}
// //       <section style={{
// //         minHeight: "100vh",
// //         background: `linear-gradient(135deg, ${navy} 0%, ${midnavy} 55%, #0d2244 100%)`,
// //         display: "flex", alignItems: "center",
// //         position: "relative", overflow: "hidden",
// //         padding: "100px 32px 60px",
// //       }}>
// //         {/* Dot grid */}
// //         <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize:"28px 28px", pointerEvents:"none" }} />
// //         {/* Subtle red accent blob */}
// //         <div style={{ position:"absolute", top:"10%", right:"5%", width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle, rgba(192,57,43,0.18) 0%, transparent 70%)", pointerEvents:"none" }} />
// //         <div style={{ position:"absolute", bottom:"-5%", left:"-5%", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle, rgba(27,58,107,0.5) 0%, transparent 70%)", pointerEvents:"none" }} />

// //         <div style={{ maxWidth:1200, margin:"0 auto", width:"100%", display:"flex", alignItems:"center", gap:60 }} className="hero-grid">
// //           {/* Left Content */}
// //           <div style={{ flex:1, animation:"fadeUp 0.9s ease both" }}>
// //             <span className="section-label">Scientific &amp; Data Driven</span>
// //             <h1 style={{
// //               fontFamily:"'Crimson Pro', Georgia, serif",
// //               fontSize: "clamp(38px, 5vw, 62px)",
// //               fontWeight:700, color:"#fff", lineHeight:1.1, marginBottom:22
// //             }}>
// //               Get the Right Career<br />
// //               <span style={{ color:"#F7931E" }}>with Expert Guidance</span>
// //             </h1>
// //             <p style={{ fontFamily:"'DM Sans', sans-serif", color:"rgba(255,255,255,0.68)", fontSize:17, lineHeight:1.75, maxWidth:520, marginBottom:36 }}>
// //               India's most trusted career development platform for students — Class 8 through Graduates. Implement your career plan rationally, with science-backed tools and real mentors.
// //             </p>
// //             <div style={{ display:"flex", gap:14, flexWrap:"wrap", marginBottom:52 }}>
// //               <button className="btn-red" onClick={() => setAuthModal("register")} style={{ padding:"14px 36px", fontSize:15 }}>Get Started Free</button>
// //               <button className="btn-outline-white" style={{ padding:"14px 32px", fontSize:15 }}>Watch Demo ▶</button>
// //             </div>
// //             {/* Stats */}
// //             <div className="stats-row" style={{ display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:16 }}>
// //               {STATS.map((s,i) => (
// //                 <div key={s.label} style={{ animation:`fadeUp 0.8s ease both`, animationDelay:`${0.2+i*0.1}s` }}>
// //                   <div style={{ fontFamily:"'Crimson Pro', serif", fontSize:28, fontWeight:700, color:"#F7931E" }}>{s.num}</div>
// //                   <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:11, color:"rgba(255,255,255,0.5)", letterSpacing:1, textTransform:"uppercase", marginTop:2 }}>{s.label}</div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>

// //           {/* Right — Compass Visual */}
// //           <div className="hero-right" style={{ flex:"0 0 420px", position:"relative", display:"flex", alignItems:"center", justifyContent:"center", animation:"float 6s ease-in-out infinite" }}>
// //             {/* Outer ring */}
// //             <div style={{ position:"relative", width:380, height:380 }}>
// //               {/* Compass circle */}
// //               <div style={{ position:"absolute", inset:0, borderRadius:"50%", border:"2px solid rgba(255,255,255,0.1)", background:"rgba(255,255,255,0.03)" }}>
// //                 {/* Compass ticks */}
// //                 {Array.from({length:32}).map((_,i) => (
// //                   <div key={i} style={{ position:"absolute", top:"50%", left:"50%", width:i%8===0?3:1.5, height:i%8===0?18:10, background:i%8===0?"rgba(255,255,255,0.6)":"rgba(255,255,255,0.2)", transformOrigin:"top center", transform:`rotate(${i*11.25}deg) translateX(-50%) translateY(${-(190-(i%8===0?18:10))}px)` }} />
// //                 ))}
// //                 {/* N S E W labels */}
// //                 {[["N","top",8],["S","bottom",8],["E","right",10],["W","left",10]].map(([d,side,offset])=>(
// //                   <div key={d} style={{ position:"absolute", [side]:offset, left:side==="right"?undefined:side==="left"?offset:"50%", right:side==="left"?undefined:undefined, transform:["top","bottom"].includes(side)?"translateX(-50%)":undefined, fontFamily:"'DM Sans', sans-serif", fontWeight:700, fontSize:13, color:d==="N"?"#C0392B":"rgba(255,255,255,0.7)" }}>{d}</div>
// //                 ))}
// //                 {/* Compass arrows */}
// //                 <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
// //                   <svg width="80" height="80" viewBox="0 0 80 80" style={{ animation:"compassSpin 4s ease-in-out infinite" }}>
// //                     <polygon points="40,8 46,40 40,36 34,40" fill="#C0392B"/>
// //                     <polygon points="40,72 46,40 40,44 34,40" fill="rgba(255,255,255,0.5)"/>
// //                     <circle cx="40" cy="40" r="5" fill="#fff"/>
// //                   </svg>
// //                 </div>
// //               </div>

// //               {/* Center photo circle */}
// //               <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:220, height:220, borderRadius:"50%", overflow:"hidden", border:"4px solid rgba(255,255,255,0.15)" }}>
// //                 <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&q=80" alt="Graduates" style={{ width:"100%", height:"100%", objectFit:"cover", filter:"grayscale(30%)" }} />
// //                 <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(192,57,43,0.75) 0%, transparent 55%)" }} />
// //                 <div style={{ position:"absolute", bottom:0, left:0, right:0, textAlign:"center", padding:"0 0 16px" }}>
// //                   <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:700, fontSize:13, color:"#fff", letterSpacing:2, textTransform:"uppercase" }}>Graduates</div>
// //                 </div>
// //               </div>

// //               {/* Floating segment chips */}
// //               {[{label:"Class 8-9",angle:-130,dist:175},{ label:"Class 10-12",angle:-50,dist:175},{label:"UG Students",angle:130,dist:175},{label:"PG / Alumni",angle:50,dist:175}].map(({label,angle,dist})=>{
// //                 const rad = (angle*Math.PI)/180;
// //                 return (
// //                   <div key={label} style={{ position:"absolute", top:`calc(50% + ${Math.sin(rad)*dist}px)`, left:`calc(50% + ${Math.cos(rad)*dist}px)`, transform:"translate(-50%,-50%)", background:"rgba(255,255,255,0.1)", backdropFilter:"blur(8px)", border:"1px solid rgba(255,255,255,0.18)", borderRadius:20, padding:"5px 12px", fontFamily:"'DM Sans', sans-serif", fontSize:11, color:"rgba(255,255,255,0.85)", fontWeight:600, whiteSpace:"nowrap" }}>
// //                     {label}
// //                   </div>
// //                 );
// //               })}
// //             </div>
// //           </div>
// //         </div>

// //         {/* Scroll cue */}
// //         <div style={{ position:"absolute", bottom:28, left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:6, animation:"float 2.5s ease-in-out infinite" }}>
// //           <div style={{ width:1.5, height:36, background:"linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)", borderRadius:2 }} />
// //           <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:10, color:"rgba(255,255,255,0.35)", letterSpacing:3 }}>SCROLL</div>
// //         </div>
// //       </section>

// //       {/* ─── ABOUT ─── */}
// //       <section style={{ padding:"90px 32px", background:"#fff" }}>
// //         <div style={{ maxWidth:1100, margin:"0 auto" }}>
// //           <div className="about-grid" style={{ display:"flex", gap:70, alignItems:"center" }}>
// //             {/* Visual side */}
// //             <div style={{ flex:"0 0 44%", position:"relative" }}>
// //               <div style={{ borderRadius:18, overflow:"hidden", boxShadow:"0 30px 60px rgba(10,26,58,0.14)" }}>
// //                 <img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&q=80" alt="Students" style={{ width:"100%", height:370, objectFit:"cover", display:"block" }} />
// //                 <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(10,26,58,0.6) 0%, transparent 55%)" }} />
// //                 <div style={{ position:"absolute", bottom:24, left:24, display:"flex", gap:12 }}>
// //                   {[{n:"2015",l:"Founded"},{n:"10K+",l:"Lives Changed"}].map(b=>(
// //                     <div key={b.l} style={{ background:"rgba(255,255,255,0.92)", borderRadius:10, padding:"10px 18px", backdropFilter:"blur(8px)" }}>
// //                       <div style={{ fontFamily:"'Crimson Pro', serif", fontSize:22, fontWeight:700, color:midnavy }}>{b.n}</div>
// //                       <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:11, color:"#888" }}>{b.l}</div>
// //                     </div>
// //                   ))}
// //                 </div>
// //               </div>
// //               {/* Deco ring */}
// //               <div style={{ position:"absolute", top:-18, right:-18, width:72, height:72, borderRadius:"50%", border:"2.5px dashed rgba(192,57,43,0.3)", animation:"spin 18s linear infinite" }} />
// //             </div>

// //             {/* Text side */}
// //             <div style={{ flex:1 }}>
// //               <span className="section-label">Our Story</span>
// //               <h2 style={{ fontFamily:"'Crimson Pro', serif", fontSize:40, fontWeight:700, color:navy, lineHeight:1.15, marginBottom:20 }}>
// //                 Shaping Careers,<br /><span style={{ color:crimson }}>Building Futures</span>
// //               </h2>
// //               <p style={{ fontFamily:"'DM Sans', sans-serif", color:"#555", lineHeight:1.8, fontSize:15, marginBottom:16 }}>
// //                 Operation Yuva Sankalp was built from a single belief — every young Indian deserves the right career guidance, regardless of background, location, or resources.
// //               </p>
// //               <p style={{ fontFamily:"'DM Sans', sans-serif", color:"#555", lineHeight:1.8, fontSize:15, marginBottom:28 }}>
// //                 Under the visionary leadership of <strong style={{ color:navy }}>CEO Saran Sir</strong>, we've built India's most comprehensive career ecosystem — connecting students with the right tools, mentors, and opportunities at every stage.
// //               </p>
// //               {/* CEO card */}
// //               <div style={{ background:"linear-gradient(135deg, #f7f9ff, #fff4f2)", border:`1px solid rgba(27,58,107,0.1)`, borderRadius:14, padding:"18px 22px", display:"flex", alignItems:"center", gap:16 }}>
// //                 <div style={{ width:52, height:52, borderRadius:"50%", background:`linear-gradient(135deg, ${midnavy}, ${crimson})`, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontFamily:"'DM Sans', sans-serif", fontWeight:700, fontSize:20, flexShrink:0 }}>S</div>
// //                 <div>
// //                   <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:700, color:navy, fontSize:15 }}>Saran Sir</div>
// //                   <div style={{ fontFamily:"'DM Sans', sans-serif", color:crimson, fontSize:12, fontWeight:600, marginBottom:4 }}>Founder &amp; CEO</div>
// //                   <div style={{ fontFamily:"'DM Sans', sans-serif", color:"#888", fontSize:12, fontStyle:"italic" }}>"Every student deserves a champion in their corner."</div>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ─── SERVICES ─── */}
// //       <section style={{ padding:"90px 32px", background:"#f5f7fb" }}>
// //         <div style={{ maxWidth:1200, margin:"0 auto" }}>
// //           <div style={{ textAlign:"center", marginBottom:56 }}>
// //             <span className="section-label">What We Offer</span>
// //             <h2 style={{ fontFamily:"'Crimson Pro', serif", fontSize:42, fontWeight:700, color:navy, marginBottom:10 }}>Yuva Sankalp Services</h2>
// //             <p style={{ fontFamily:"'DM Sans', sans-serif", color:"#777", fontSize:16 }}>Everything you need to build a winning career — in one place.</p>
// //           </div>
// //           <div className="services-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:22 }}>
// //             {SERVICES.map((svc,i)=>(
// //               <div key={svc.title} className="svc-card" style={{ background:"#fff", borderRadius:16, padding:"28px 22px", border:"1px solid #e8edf5", position:"relative", overflow:"hidden" }}>
// //                 <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:svc.accent }} />
// //                 <div style={{ width:50, height:50, borderRadius:12, background:`${svc.accent}12`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, marginBottom:14 }}>{svc.icon}</div>
// //                 <h3 style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:700, color:navy, fontSize:15, marginBottom:8 }}>{svc.title}</h3>
// //                 <p style={{ fontFamily:"'DM Sans', sans-serif", color:"#777", fontSize:13, lineHeight:1.65 }}>{svc.desc}</p>
// //                 <div style={{ marginTop:14, fontFamily:"'DM Sans', sans-serif", fontWeight:600, fontSize:12, color:svc.accent, cursor:"pointer" }}>Learn more →</div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ─── TESTIMONIALS ─── */}
// //       <section style={{ padding:"90px 32px", background:"#fff" }}>
// //         <div style={{ maxWidth:1100, margin:"0 auto" }}>
// //           <div style={{ textAlign:"center", marginBottom:56 }}>
// //             <span className="section-label">Success Stories</span>
// //             <h2 style={{ fontFamily:"'Crimson Pro', serif", fontSize:42, fontWeight:700, color:navy, marginBottom:10 }}>Testimonials</h2>
// //             <p style={{ fontFamily:"'DM Sans', sans-serif", color:"#777", fontSize:16 }}>Real stories from students whose lives we've transformed.</p>
// //           </div>

// //           <div className="testimonials-row" style={{ display:"flex", gap:20, justifyContent:"center", overflow:"hidden" }}>
// //             {TESTIMONIALS.map((t,i)=>{
// //               const active = i === activeTestimonial;
// //               return (
// //                 <div key={t.name} style={{ flex:"0 0 240px", background: active ? `linear-gradient(135deg, ${navy}, ${midnavy})` : "#f5f7fb", borderRadius:18, padding:"28px 24px", border: active ? "none" : "1px solid #e8edf5", transform: active ? "scale(1.06)" : "scale(0.94)", opacity: active ? 1 : 0.55, transition:"all 0.5s ease", boxShadow: active ? "0 24px 50px rgba(10,26,58,0.25)" : "none" }}>
// //                   <div style={{ width:56, height:56, borderRadius:"50%", background: active?"rgba(255,255,255,0.18)":`linear-gradient(135deg, ${midnavy}, ${crimson})`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'DM Sans', sans-serif", fontWeight:700, fontSize:18, color:"#fff", margin:"0 auto 18px", border: active?"2px solid rgba(255,255,255,0.35)":"none" }}>{t.initials}</div>
// //                   <p style={{ fontFamily:"'DM Sans', sans-serif", fontSize:13, lineHeight:1.75, color: active?"rgba(255,255,255,0.88)":"#555", textAlign:"center", marginBottom:18, fontStyle:"italic" }}>"{t.quote}"</p>
// //                   <div style={{ textAlign:"center" }}>
// //                     <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:700, fontSize:14, color: active?"#fff":navy }}>{t.name}</div>
// //                     <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:12, color: active?"rgba(255,255,255,0.55)":"#999", marginTop:3 }}>{t.role}</div>
// //                   </div>
// //                 </div>
// //               );
// //             })}
// //           </div>

// //           {/* Dots */}
// //           <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:30 }}>
// //             {TESTIMONIALS.map((_,i)=>(
// //               <button key={i} onClick={()=>setActiveTestimonial(i)} style={{ width:i===activeTestimonial?28:9, height:9, borderRadius:5, border:"none", background:i===activeTestimonial?crimson:"#d8e0ee", cursor:"pointer", transition:"all 0.3s" }} />
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ─── CTA BANNER ─── */}
// //       <section style={{ padding:"70px 32px", background:`linear-gradient(135deg, ${navy}, ${midnavy})` }}>
// //         <div style={{ maxWidth:700, margin:"0 auto", textAlign:"center" }}>
// //           <span style={{ fontFamily:"'DM Sans', sans-serif", fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:"rgba(247,147,30,0.9)", display:"block", marginBottom:14 }}>Start Today</span>
// //           <h2 style={{ fontFamily:"'Crimson Pro', serif", fontSize:42, fontWeight:700, color:"#fff", marginBottom:16, lineHeight:1.2 }}>
// //             Your Career Journey Starts Here
// //           </h2>
// //           <p style={{ fontFamily:"'DM Sans', sans-serif", color:"rgba(255,255,255,0.65)", fontSize:16, lineHeight:1.7, marginBottom:36 }}>
// //             Join thousands of students who have found clarity, direction, and success with Operation Yuva Sankalp.
// //           </p>
// //           <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
// //             <button className="btn-red" onClick={()=>setAuthModal("register")} style={{ padding:"15px 40px", fontSize:15 }}>Register Free →</button>
// //             <button className="btn-outline-white" onClick={()=>setAuthModal("login")} style={{ padding:"14px 36px", fontSize:15 }}>Log In</button>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ─── FOOTER ─── */}
// //       <footer style={{ background:"#07111f", padding:"60px 32px 28px" }}>
// //         <div style={{ maxWidth:1100, margin:"0 auto" }}>
// //           <div className="footer-grid" style={{ display:"grid", gridTemplateColumns:"2fr 1.5fr 1.5fr", gap:60, marginBottom:48 }}>
// //             {/* Brand */}
// //             <div>
// //               <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18 }}>
// //                 <div style={{ width:36, height:36, background:`linear-gradient(135deg, ${crimson}, #e74c3c)`, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>🎓</div>
// //                 <div>
// //                   <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:700, fontSize:11, color:"#fff", letterSpacing:1.5 }}>OPERATION YUVA</div>
// //                   <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:10, color:"rgba(247,147,30,0.8)", letterSpacing:2.5 }}>SANKALP</div>
// //                 </div>
// //               </div>
// //               <p style={{ fontFamily:"'DM Sans', sans-serif", color:"rgba(255,255,255,0.45)", fontSize:13, lineHeight:1.8, maxWidth:280, marginBottom:24 }}>India's premier career development platform — empowering students from Class 8 to Graduates.</p>
// //               <div style={{ display:"flex", gap:10 }}>
// //                 {["f","X","in","YT"].map(s=>(
// //                   <div key={s} style={{ width:34, height:34, borderRadius:8, border:"1px solid rgba(255,255,255,0.12)", display:"flex", alignItems:"center", justifyContent:"center", color:"rgba(255,255,255,0.5)", fontFamily:"'DM Sans', sans-serif", fontWeight:700, fontSize:12, cursor:"pointer", transition:"all 0.25s" }}
// //                     onMouseEnter={e=>{e.currentTarget.style.background=crimson; e.currentTarget.style.borderColor=crimson; e.currentTarget.style.color="#fff";}}
// //                     onMouseLeave={e=>{e.currentTarget.style.background="transparent"; e.currentTarget.style.borderColor="rgba(255,255,255,0.12)"; e.currentTarget.style.color="rgba(255,255,255,0.5)";}}>
// //                     {s}
// //                   </div>
// //                 ))}
// //               </div>
// //             </div>

// //             {/* Links */}
// //             <div>
// //               <h4 style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:700, color:"#fff", fontSize:13, marginBottom:18, letterSpacing:1.5, textTransform:"uppercase" }}>Quick Links</h4>
// //               {["About","Career Programs","Career Tools","Career Blogs","Career Library","Contact","Register"].map(l=>(
// //                 <a key={l} href="#" style={{ fontFamily:"'DM Sans', sans-serif", color:"rgba(255,255,255,0.48)", fontSize:13, textDecoration:"none", display:"block", marginBottom:10, transition:"color 0.25s" }}
// //                   onMouseEnter={e=>e.currentTarget.style.color="#F7931E"}
// //                   onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,0.48)"}>{l}</a>
// //               ))}
// //             </div>

// //             {/* Contact + Newsletter */}
// //             <div>
// //               <h4 style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:700, color:"#fff", fontSize:13, marginBottom:18, letterSpacing:1.5, textTransform:"uppercase" }}>Contact</h4>
// //               {[["📱","+000 000 000"],["✉️","info@icpmonline.in"],["🕐","10 am — 7 pm"]].map(([icon,txt])=>(
// //                 <div key={txt} style={{ display:"flex", gap:10, marginBottom:12, alignItems:"center" }}>
// //                   <span style={{ fontSize:13 }}>{icon}</span>
// //                   <span style={{ fontFamily:"'DM Sans', sans-serif", color:"rgba(255,255,255,0.48)", fontSize:13 }}>{txt}</span>
// //                 </div>
// //               ))}
// //               <h4 style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:700, color:"#fff", fontSize:13, marginTop:26, marginBottom:14, letterSpacing:1.5, textTransform:"uppercase" }}>Newsletter</h4>
// //               <div style={{ display:"flex", gap:8 }}>
// //                 <input placeholder="Your email" style={{ flex:1, padding:"10px 12px", background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:8, color:"#fff", fontFamily:"'DM Sans', sans-serif", fontSize:13, outline:"none" }} />
// //                 <button className="btn-red" style={{ padding:"10px 16px", fontSize:13, borderRadius:8 }}>Go</button>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Bottom bar */}
// //           <div style={{ borderTop:"1px solid rgba(255,255,255,0.07)", paddingTop:22, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
// //             <div style={{ display:"flex", gap:22 }}>
// //               {["Terms & Conditions","Privacy Policy"].map(l=>(
// //                 <a key={l} href="#" style={{ fontFamily:"'DM Sans', sans-serif", color:"rgba(255,255,255,0.3)", fontSize:12, textDecoration:"none" }}>{l}</a>
// //               ))}
// //             </div>
// //             <div style={{ fontFamily:"'DM Sans', sans-serif", color:"rgba(255,255,255,0.25)", fontSize:12 }}>
// //               © 2024 Operation Yuva Sankalp. All rights reserved. | Powered by ICPM
// //             </div>
// //           </div>
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // }

// import { useState, useEffect, useRef } from "react";

// const NAV_LINKS = ["About", "Programs", "Career Tools", "Blogs", "Contact"];

// const SERVICES = [
//   { icon: "📄", title: "Resume Builder", desc: "Craft ATS-optimised graduate resumes that land interviews at top recruiters.", accent: "#F88401" },
//   { icon: "🔔", title: "Job Alerts", desc: "Real-time graduate job openings and campus placement notifications.", accent: "#6B4C2A" },
//   { icon: "📱", title: "Career App", desc: "Your complete graduate career roadmap — accessible anytime, anywhere.", accent: "#F88401" },
//   { icon: "⚡", title: "Crash Courses", desc: "Intensive short courses designed for graduates to master in-demand skills.", accent: "#6B4C2A" },
//   { icon: "📚", title: "E-Library", desc: "Curated study material handpicked for every graduate discipline.", accent: "#F88401" },
//   { icon: "🎯", title: "Mock Tests", desc: "Smart mock exams and preparation tools for competitive graduate exams.", accent: "#6B4C2A" },
//   { icon: "🧭", title: "Career Counseling", desc: "One-on-one sessions with verified expert counselors for graduates.", accent: "#F88401" },
//   { icon: "🪪", title: "Graduate Pass", desc: "Your digital access card to all OYS graduate resources and events.", accent: "#6B4C2A" },
// ];

// const TESTIMONIALS = [
//   { name: "Priya Sharma", role: "Engineering Graduate, IIT Bombay", quote: "OYS transformed my career completely. The counseling sessions helped me choose the right postgrad path.", initials: "PS" },
//   { name: "Rahul Verma", role: "MBA Graduate, IIM Calcutta", quote: "The resume builder and crash courses helped me land my dream placement within months of graduating.", initials: "RV" },
//   { name: "Ananya Reddy", role: "B.Tech Graduate, BITS Pilani", quote: "The mock tests and e-library are incredible resources tailored exactly for graduates like me.", initials: "AR" },
//   { name: "Kiran Patel", role: "B.Com Graduate, Mumbai University", quote: "OYS counseling helped me discover my passion for finance. Truly life-changing for fresh graduates.", initials: "KP" },
//   { name: "Meera Nair", role: "BA Graduate, Delhi University", quote: "From campus to career — OYS made that transition smooth and full of clarity and confidence.", initials: "MN" },
// ];

// const STATS = [
//   { num: "200+", label: "Graduate Courses" },
//   { num: "50+", label: "Expert Mentors" },
//   { num: "10K+", label: "Graduates Helped" },
//   { num: "98%", label: "Placement Rate" },
// ];

// const GRAD_IMAGES = [
//   "https://images.unsplash.com/photo-1627556704302-624286467c65?w=500&q=80",
//   "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=500&q=80",
//   "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=500&q=80",
//   "https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=500&q=80",
// ];

// // Auth Modal
// function AuthModal({ mode, onClose }) {
//   const [step, setStep] = useState("input");
//   const [authMode, setAuthMode] = useState(mode);
//   const [input, setInput] = useState("");
//   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const otpRefs = useRef([]);

//   const isEmail = input.includes("@");
//   const fakeDelay = (ms) => new Promise((res) => setTimeout(res, ms));

//   const handleSendOtp = async () => {
//     if (!input.trim()) { setError("Please enter your email or phone number."); return; }
//     if (!isEmail && !/^\d{10}$/.test(input.replace(/\s/g, ""))) { setError("Enter a valid 10-digit phone number or email."); return; }
//     setError(""); setLoading(true);
//     await fakeDelay(1200);
//     setLoading(false);
//     setStep("otp");
//   };

//   const handleOtpChange = (val, idx) => {
//     const digits = [...otp];
//     digits[idx] = val.replace(/\D/, "").slice(-1);
//     setOtp(digits);
//     if (val && idx < 5) otpRefs.current[idx + 1]?.focus();
//   };

//   const handleOtpKeyDown = (e, idx) => {
//     if (e.key === "Backspace" && !otp[idx] && idx > 0) otpRefs.current[idx - 1]?.focus();
//   };

//   const handleVerifyOtp = async () => {
//     const code = otp.join("");
//     if (code.length < 6) { setError("Enter the 6-digit OTP."); return; }
//     setError(""); setLoading(true);
//     await fakeDelay(1000);
//     setLoading(false);
//     if (authMode === "register") setStep("password");
//     else setStep("done");
//   };

//   const handleSetPassword = async () => {
//     if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
//     if (authMode === "register" && password !== confirmPassword) { setError("Passwords do not match."); return; }
//     setError(""); setLoading(true);
//     await fakeDelay(1200);
//     setLoading(false);
//     setStep("done");
//   };

//   const handleOpenApp = () => {
//     window.open("https://oys1-rn2w.vercel.app/", "_blank");
//     onClose();
//   };

//   return (
//     <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(60,40,10,0.55)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, backdropFilter: "blur(4px)" }}>
//       <div onClick={e => e.stopPropagation()} style={{ background: "#FFFEF9", borderRadius: 22, width: "100%", maxWidth: 420, overflow: "hidden", boxShadow: "0 40px 80px rgba(100,70,20,0.25)", border: "1px solid #E8D9B8" }}>
//         <div style={{ background: "linear-gradient(135deg, #F3F3F3 0%, #EDD9A3 100%)", padding: "28px 32px 24px", position: "relative", borderBottom: "1px solid #DEC98A" }}>
//           <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "rgba(139,105,20,0.15)", border: "none", color: "#6B4C2A", width: 32, height: 32, borderRadius: "50%", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
//           <div style={{ fontSize: 28, marginBottom: 8 }}>🎓</div>
//           <h2 style={{ color: "#3A2A0A", fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 700, margin: 0 }}>
//             {step === "done" ? "Welcome, Graduate!" : authMode === "register" ? "Join OYS Today" : "Welcome Back"}
//           </h2>
//           <p style={{ color: "#7A5C2A", fontSize: 13, margin: "6px 0 0", fontFamily: "sans-serif" }}>
//             {step === "input" && "Enter your email or phone to continue"}
//             {step === "otp" && `OTP sent to ${input}`}
//             {step === "password" && (authMode === "register" ? "Set a secure password" : "Enter your password")}
//             {step === "done" && "Your graduate career journey begins now!"}
//           </p>
//           {step !== "done" && (
//             <div style={{ display: "flex", gap: 6, marginTop: 16 }}>
//               {["input", "otp", "password"].map((s, i) => (
//                 <div key={s} style={{ height: 3, flex: 1, borderRadius: 2, background: ["input", "otp", "password"].indexOf(step) >= i ? "#F88401" : "rgba(139,105,20,0.25)", transition: "background 0.3s" }} />
//               ))}
//             </div>
//           )}
//         </div>

//         <div style={{ padding: "28px 32px 32px", background: "#FFFEF9" }}>
//           {error && <div style={{ background: "#fff5e6", border: "1px solid #DEC98A", color: "#6B4C2A", padding: "10px 14px", borderRadius: 10, fontSize: 13, marginBottom: 16, fontFamily: "sans-serif" }}>{error}</div>}

//           {step === "input" && (
//             <>
//               <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#3A2A0A", marginBottom: 6, fontFamily: "sans-serif" }}>Email or Phone Number</label>
//               <input style={{ width: "100%", padding: "12px 14px", border: "2px solid #E8D9B8", borderRadius: 10, fontSize: 14, fontFamily: "sans-serif", outline: "none", boxSizing: "border-box", color: "#3A2A0A", background: "#FFFDF5" }} placeholder="e.g. priya@gmail.com or 9876543210" value={input} onChange={e => { setInput(e.target.value); setError(""); }} onKeyDown={e => e.key === "Enter" && handleSendOtp()} autoFocus />
//               <button style={{ width: "100%", padding: 14, background: "linear-gradient(135deg, #F88401, #A07820)", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "sans-serif", marginTop: 20, opacity: loading ? 0.7 : 1 }} onClick={handleSendOtp} disabled={loading}>{loading ? "Sending OTP…" : "Send OTP →"}</button>
//               <p style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: "#8B7355", fontFamily: "sans-serif" }}>
//                 {authMode === "register" ? "Already a member? " : "New graduate? "}
//                 <span onClick={() => { setAuthMode(authMode === "register" ? "login" : "register"); setError(""); }} style={{ color: "#F88401", fontWeight: 700, cursor: "pointer", textDecoration: "underline" }}>{authMode === "register" ? "Log in" : "Register Free"}</span>
//               </p>
//             </>
//           )}

//           {step === "otp" && (
//             <>
//               <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#3A2A0A", marginBottom: 6, fontFamily: "sans-serif" }}>Enter 6-digit OTP</label>
//               <div style={{ display: "flex", gap: 8, marginTop: 4, marginBottom: 8 }}>
//                 {otp.map((d, i) => (
//                   <input key={i} ref={el => otpRefs.current[i] = el} value={d} maxLength={1} onChange={e => handleOtpChange(e.target.value, i)} onKeyDown={e => handleOtpKeyDown(e, i)}
//                     style={{ width: 48, height: 52, textAlign: "center", fontSize: 22, fontWeight: 700, fontFamily: "monospace", border: "2px solid", borderColor: d ? "#F88401" : "#E8D9B8", borderRadius: 10, outline: "none", color: "#3A2A0A", background: "#FFFDF5" }} />
//                 ))}
//               </div>
//               <p style={{ fontSize: 12, color: "#8B7355", fontFamily: "sans-serif", marginBottom: 20 }}>Didn't receive it? <span style={{ color: "#F88401", fontWeight: 700, cursor: "pointer", textDecoration: "underline" }} onClick={() => setOtp(["","","","","",""])}>Resend OTP</span></p>
//               <button style={{ width: "100%", padding: 14, background: "linear-gradient(135deg, #F88401, #A07820)", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "sans-serif", opacity: loading ? 0.7 : 1 }} onClick={handleVerifyOtp} disabled={loading}>{loading ? "Verifying…" : "Verify OTP →"}</button>
//               <button style={{ width: "100%", padding: 12, background: "transparent", color: "#8B7355", border: "none", cursor: "pointer", fontFamily: "sans-serif", fontSize: 13, marginTop: 10 }} onClick={() => { setStep("input"); setOtp(["","","","","",""]); setError(""); }}>← Back</button>
//             </>
//           )}

//           {step === "password" && (
//             <>
//               <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#3A2A0A", marginBottom: 6, fontFamily: "sans-serif" }}>{authMode === "register" ? "Create Password" : "Enter Password"}</label>
//               <input style={{ width: "100%", padding: "12px 14px", border: "2px solid #E8D9B8", borderRadius: 10, fontSize: 14, fontFamily: "sans-serif", outline: "none", boxSizing: "border-box", color: "#3A2A0A", background: "#FFFDF5" }} type="password" placeholder="Minimum 6 characters" value={password} onChange={e => { setPassword(e.target.value); setError(""); }} />
//               {authMode === "register" && (
//                 <>
//                   <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#3A2A0A", marginTop: 14, marginBottom: 6, fontFamily: "sans-serif" }}>Confirm Password</label>
//                   <input style={{ width: "100%", padding: "12px 14px", border: "2px solid #E8D9B8", borderRadius: 10, fontSize: 14, fontFamily: "sans-serif", outline: "none", boxSizing: "border-box", color: "#3A2A0A", background: "#FFFDF5" }} type="password" placeholder="Re-enter password" value={confirmPassword} onChange={e => { setConfirmPassword(e.target.value); setError(""); }} />
//                 </>
//               )}
//               <button style={{ width: "100%", padding: 14, background: "linear-gradient(135deg, #F88401, #A07820)", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "sans-serif", marginTop: 20, opacity: loading ? 0.7 : 1 }} onClick={handleSetPassword} disabled={loading}>{loading ? "Setting up…" : authMode === "register" ? "Create Account →" : "Log In →"}</button>
//               <button style={{ width: "100%", padding: 12, background: "transparent", color: "#8B7355", border: "none", cursor: "pointer", fontFamily: "sans-serif", fontSize: 13, marginTop: 10 }} onClick={() => { setStep("otp"); setPassword(""); setConfirmPassword(""); setError(""); }}>← Back</button>
//             </>
//           )}

//           {step === "done" && (
//             <div style={{ textAlign: "center", padding: "10px 0 0" }}>
//               <div style={{ fontSize: 56, marginBottom: 12 }}>🎉</div>
//               <p style={{ fontFamily: "sans-serif", color: "#5A4020", lineHeight: 1.6, fontSize: 15, marginBottom: 28 }}>
//                 {authMode === "register" ? "Your graduate account is ready. Begin your career transformation!" : "You're in. Your career dashboard awaits."}
//               </p>
//               <button style={{ width: "100%", padding: 14, background: "linear-gradient(135deg, #F88401, #A07820)", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "sans-serif" }} onClick={handleOpenApp}>Open My Dashboard →</button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// // Animated Compass Component
// function AnimatedCompass() {
//   const [angle, setAngle] = useState(0);
//   const [imgIndex, setImgIndex] = useState(0);
//   const raf = useRef(null);
//   const start = useRef(null);

//   useEffect(() => {
//     const animate = (ts) => {
//       if (!start.current) start.current = ts;
//       const elapsed = ts - start.current;
//       setAngle(Math.sin(elapsed / 2000) * 22);
//       raf.current = requestAnimationFrame(animate);
//     };
//     raf.current = requestAnimationFrame(animate);
//     return () => cancelAnimationFrame(raf.current);
//   }, []);

//   useEffect(() => {
//     const t = setInterval(() => setImgIndex(p => (p + 1) % GRAD_IMAGES.length), 3000);
//     return () => clearInterval(t);
//   }, []);

//   const chips = [
//     { label: "Engineering Grads", angle: -125, dist: 178 },
//     { label: "MBA Graduates", angle: -55, dist: 178 },
//     { label: "Arts & Commerce", angle: 125, dist: 178 },
//     { label: "Science Grads", angle: 55, dist: 178 },
//   ];

//   return (
//     <div style={{ position: "relative", width: 390, height: 390, flexShrink: 0 }}>
//       {/* Outer spinning ring */}
//       <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "1.5px solid rgba(139,105,20,0.25)", background: "rgba(255,252,240,0.06)", animation: "outerSpin 30s linear infinite" }}>
//         {Array.from({ length: 36 }).map((_, i) => (
//           <div key={i} style={{ position: "absolute", top: "50%", left: "50%", width: i % 9 === 0 ? 3 : i % 3 === 0 ? 2 : 1.5, height: i % 9 === 0 ? 20 : i % 3 === 0 ? 12 : 8, background: i % 9 === 0 ? "rgba(139,105,20,0.8)" : i % 3 === 0 ? "rgba(139,105,20,0.45)" : "rgba(139,105,20,0.2)", transformOrigin: "top center", transform: `rotate(${i * 10}deg) translateX(-50%) translateY(${-(195 - (i % 9 === 0 ? 20 : 10))}px)` }} />
//         ))}
//         {/* Cardinal labels */}
//         {[["N", "top", 10, true], ["S", "bottom", 10, false], ["E", "right", 10, false], ["W", "left", 10, false]].map(([d, side, offset, isN]) => (
//           <div key={d} style={{ position: "absolute", [side]: offset, left: ["top","bottom"].includes(side) ? "50%" : undefined, transform: ["top","bottom"].includes(side) ? "translateX(-50%)" : undefined, fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: 14, color: isN ? "#F88401" : "rgba(139,105,20,0.5)", letterSpacing: 2 }}>{d}</div>
//         ))}
//       </div>

//       {/* Inner decorative ring */}
//       <div style={{ position: "absolute", top: 24, left: 24, right: 24, bottom: 24, borderRadius: "50%", border: "1px dashed rgba(139,105,20,0.2)" }} />

//       {/* Compass needle */}
//       <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 3 }}>
//         <svg width="90" height="90" viewBox="0 0 90 90" style={{ transform: `rotate(${angle}deg)`, transition: "transform 0.05s linear", filter: "drop-shadow(0 2px 6px rgba(139,105,20,0.3))" }}>
//           <polygon points="45,6 51,45 45,39 39,45" fill="#F88401" />
//           <polygon points="45,84 51,45 45,51 39,45" fill="rgba(240, 239, 235, 0.35)" />
//           <circle cx="45" cy="45" r="7" fill="#F3F3F3" stroke="#F88401" strokeWidth="2" />
//           <circle cx="45" cy="45" r="3" fill="#f3f3f3" />
//         </svg>
//       </div>

//       {/* Center photo with crossfade */}
//       <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 215, height: 215, borderRadius: "50%", overflow: "hidden", border: "3px solid rgba(139,105,20,0.3)", boxShadow: "0 8px 32px rgba(100,70,10,0.2)", zIndex: 2 }}>
//         {GRAD_IMAGES.map((img, i) => (
//           <img key={img} src={img} alt="Indian Graduate" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: i === imgIndex ? 1 : 0, transition: "opacity 1.2s ease", filter: "sepia(20%) saturate(0.9)" }} />
//         ))}
//         <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(139,105,20,0.65) 0%, transparent 55%)" }} />
//         <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, textAlign: "center", padding: "0 0 18px" }}>
//           <div style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 13, color: "#FFFDF5", letterSpacing: 2.5, textTransform: "uppercase" }}>Graduates</div>
//         </div>
//       </div>

//       {/* Floating chips */}
//       {chips.map(({ label, angle: a, dist }) => {
//         const rad = (a * Math.PI) / 180;
//         return (
//           <div key={label} style={{ position: "absolute", top: `calc(50% + ${Math.sin(rad) * dist}px)`, left: `calc(50% + ${Math.cos(rad) * dist}px)`, transform: "translate(-50%,-50%)", background: "rgba(255,252,240,0.92)", backdropFilter: "blur(8px)", border: "1px solid rgba(139,105,20,0.3)", borderRadius: 20, padding: "5px 13px", fontFamily: "'DM Sans', sans-serif", fontSize: 10.5, color: "#5A3E0A", fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 2px 12px rgba(100,70,10,0.12)", zIndex: 4, letterSpacing: 0.3 }}>{label}</div>
//         );
//       })}
//     </div>
//   );
// }

// export default function App() {
//   const [scrolled, setScrolled] = useState(false);
//   const [authModal, setAuthModal] = useState(null);
//   const [activeTestimonial, setActiveTestimonial] = useState(0);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [heroVisible, setHeroVisible] = useState(false);

//   useEffect(() => {
//     setTimeout(() => setHeroVisible(true), 100);
//     const fn = () => setScrolled(window.scrollY > 60);
//     window.addEventListener("scroll", fn);
//     return () => window.removeEventListener("scroll", fn);
//   }, []);

//   useEffect(() => {
//     const t = setInterval(() => setActiveTestimonial(p => (p + 1) % TESTIMONIALS.length), 4500);
//     return () => clearInterval(t);
//   }, []);

//   const cream = "#F3F3F3";
//   const deepCream = "#EDD9A3";
//   const gold = "#f88401";
//   const darkGold = "#6B4C2A";
//   const offWhite = "#FFFEF9";
//   const paleWhite = "#FFFDF5";

//   return (
//     <div style={{ fontFamily: "'Georgia', serif", background: offWhite, overflowX: "hidden" }}>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=Lato:wght@300;400;700&display=swap');
//         * { margin: 0; padding: 0; box-sizing: border-box; }
//         html { scroll-behavior: smooth; }

//         @keyframes fadeUp { from { opacity:0; transform:translateY(32px); } to { opacity:1; transform:translateY(0); } }
//         @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
//         @keyframes floatY { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
//         @keyframes outerSpin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
//         @keyframes shimmer { 0%{background-position:-400px 0} 100%{background-position:400px 0} }
//         @keyframes pulse { 0%,100%{opacity:0.6;transform:scale(1)} 50%{opacity:1;transform:scale(1.04)} }
//         @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
//         @keyframes rotateDash { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

//         .nav-link {
//           font-family: 'Lato', sans-serif;
//           font-size: 13.5px;
//           font-weight: 400;
//           color: rgba(90,62,10,0.75);
//           text-decoration: none;
//           padding: 6px 0;
//           position: relative;
//           letter-spacing: 0.5px;
//           transition: color 0.25s;
//         }
//         .nav-link::after { content:''; position:absolute; bottom:-2px; left:0; width:0; height:1.5px; background:#FFA500 ; transition:width 0.3s; }
//         .nav-link:hover { color:#3A2A0A; }
//         .nav-link:hover::after { width:100%; }

//         .svc-card { transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s; cursor:pointer; }
//         .svc-card:hover { transform: translateY(-10px) scale(1.02); box-shadow: 0 24px 50px rgba(100,70,10,0.14); }

//         .btn-gold {
//           background: linear-gradient(135deg, #F88401, #A07820);
//           color: #FFFDF5;
//           border: none;
//           padding: 12px 28px;
//           border-radius: 7px;
//           font-family: 'Lato', sans-serif;
//           font-weight: 700;
//           font-size: 14px;
//           cursor: pointer;
//           transition: all 0.25s;
//           letter-spacing: 0.5px;
//         }
//         .btn-gold:hover { background: linear-gradient(135deg, #7A5C12, #F88401); transform:translateY(-1px); box-shadow:0 6px 20px rgba(139,105,20,0.3); }

//         .btn-outline-cream {
//           background: transparent;
//           color: #5A3E0A;
//           border: 1.5px solid rgba(139,105,20,0.45);
//           padding: 11px 26px;
//           border-radius: 7px;
//           font-family: 'Lato', sans-serif;
//           font-weight: 700;
//           font-size: 14px;
//           cursor: pointer;
//           transition: all 0.25s;
//         }
//         .btn-outline-cream:hover { border-color:#F88401; background:rgba(139,105,20,0.06); }

//         .section-label {
//           font-family: 'Lato', sans-serif;
//           font-size: 10.5px;
//           font-weight: 700;
//           letter-spacing: 4px;
//           text-transform: uppercase;
//           color: #F88401;
//           margin-bottom: 10px;
//           display: block;
//         }

//         .stat-num {
//           font-family: 'Playfair Display', Georgia, serif;
//           font-size: 30px;
//           font-weight: 800;
//           color: #F88401;
//           line-height: 1;
//         }

//         .hero-float { animation: floatY 7s ease-in-out infinite; }

//         @media (max-width: 768px) {
//           .hero-grid { flex-direction: column !important; }
//           .hero-right { display:none !important; }
//           .services-grid { grid-template-columns: 1fr 1fr !important; }
//           .footer-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
//           .about-grid { flex-direction: column !important; }
//           .stats-row { grid-template-columns: 1fr 1fr !important; }
//           .nav-desktop { display: none !important; }
//         }
//       `}</style>

//       {authModal && <AuthModal mode={authModal} onClose={() => setAuthModal(null)} />}

//       {/* ─── NAVBAR ─── */}
//       <nav style={{
//         position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
//         background: scrolled ? "rgba(255,253,245,0.97)" : "rgba(255,253,245,0.0)",
//         backdropFilter: scrolled ? "blur(20px)" : "none",
//         borderBottom: scrolled ? "1px solid rgba(139,105,20,0.15)" : "none",
//         transition: "all 0.4s ease",
//         padding: "0 32px",
//       }}>
//         <div style={{ maxWidth: 1200, margin: "0 auto", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//           <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//             <div style={{ width: 38, height: 38, background: "linear-gradient(135deg, #F88401, #A07820)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🎓</div>
//             <div>
//               <div style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 11.5, color: "#3A2A0A", letterSpacing: 2 }}>OPERATION YUVA</div>
//               <div style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, fontSize: 9.5, color: "#F88401", letterSpacing: 3 }}>SANKALP</div>
//             </div>
//           </div>
//           <div className="nav-desktop" style={{ display: "flex", gap: 32 }}>
//             {NAV_LINKS.map(l => <a key={l} href="#" className="nav-link">{l}</a>)}
//           </div>
//           <div style={{ display: "flex", gap: 10 }}>
//             <button className="btn-outline-cream" onClick={() => setAuthModal("login")}>Log In</button>
//             <button className="btn-gold" onClick={() => setAuthModal("register")}>Graduate Free →</button>
//           </div>
//         </div>
//       </nav>

//       {/* ─── HERO ─── */}
//       <section style={{ minHeight: "100vh", background: `linear-gradient(145deg, #FFFDF0 0%, #FBF2D8 40%, #F5E8C4 100%)`, display: "flex", alignItems: "center", position: "relative", overflow: "hidden", padding: "100px 32px 60px" }}>
//         {/* Texture pattern */}
//         <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(139,105,20,0.07) 1px, transparent 1px)", backgroundSize: "30px 30px", pointerEvents: "none" }} />
//         {/* Warm blob */}
//         <div style={{ position: "absolute", top: "5%", right: "2%", width: 550, height: 550, borderRadius: "50%", background: "radial-gradient(circle, rgba(237,217,163,0.55) 0%, transparent 70%)", pointerEvents: "none" }} />
//         <div style={{ position: "absolute", bottom: "-8%", left: "-5%", width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(245,230,200,0.6) 0%, transparent 70%)", pointerEvents: "none" }} />
//         {/* Decorative dashed ring */}
//         <div style={{ position: "absolute", top: 80, right: 60, width: 180, height: 180, borderRadius: "50%", border: "1px dashed rgba(139,105,20,0.2)", animation: "rotateDash 25s linear infinite", pointerEvents: "none" }} />

//         <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "flex", alignItems: "center", gap: 60 }} className="hero-grid">
//           {/* Left */}
//           <div style={{ flex: 1, opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateY(0)" : "translateY(30px)", transition: "all 1s cubic-bezier(0.34,1.2,0.64,1)" }}>
//             <span className="section-label">India's #1 Graduate Career Platform</span>
//             <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(36px, 4.5vw, 60px)", fontWeight: 800, color: "#3A2A0A", lineHeight: 1.1, marginBottom: 22 }}>
//               Built Exclusively<br />
//               <span style={{ color: "#F88401", fontStyle: "italic" }}>for Graduates</span>
//             </h1>
//             <p style={{ fontFamily: "'Lato', sans-serif", color: "#7A5C30", fontSize: 17, lineHeight: 1.8, maxWidth: 520, marginBottom: 14 }}>
//               Every feature, every course, every mentor at Operation Yuva Sankalp is designed with one person in mind — <strong style={{ color: "#5A3E0A" }}>the Indian graduate</strong>. From campus to career, we've got you.
//             </p>
//             <p style={{ fontFamily: "'Lato', sans-serif", color: "#9A7C50", fontSize: 14.5, lineHeight: 1.75, maxWidth: 500, marginBottom: 36, fontStyle: "italic" }}>
//               UG • PG • B.Tech • MBA • BA • B.Com • B.Sc • All Streams
//             </p>
//             <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 52 }}>
//               <button className="btn-gold" onClick={() => setAuthModal("register")} style={{ padding: "15px 38px", fontSize: 15 }}>Start Free as Graduate →</button>
//               <button className="btn-outline-cream" style={{ padding: "14px 32px", fontSize: 15 }}>Watch Demo ▶</button>
//             </div>
//             {/* Stats */}
//             <div className="stats-row" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, paddingTop: 20, borderTop: "1px solid rgba(139,105,20,0.15)" }}>
//               {STATS.map((s, i) => (
//                 <div key={s.label} style={{ animation: `fadeUp 0.8s ease both`, animationDelay: `${0.3 + i * 0.1}s` }}>
//                   <div className="stat-num">{s.num}</div>
//                   <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 11, color: "#9A7C50", letterSpacing: 1, textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Right — Animated Compass */}
//           <div className="hero-right hero-float" style={{ flex: "0 0 420px", display: "flex", alignItems: "center", justifyContent: "center", opacity: heroVisible ? 1 : 0, transition: "opacity 1.4s ease 0.4s" }}>
//             <AnimatedCompass />
//           </div>
//         </div>

//         {/* Scroll cue */}
//         <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, animation: "floatY 2.8s ease-in-out infinite" }}>
//           <div style={{ width: 1.5, height: 36, background: "linear-gradient(to bottom, rgba(139,105,20,0.4), transparent)", borderRadius: 2 }} />
//           <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 9, color: "rgba(139,105,20,0.4)", letterSpacing: 3.5, textTransform: "uppercase" }}>Scroll</div>
//         </div>
//       </section>

//       {/* ─── GRADUATE IMAGE STRIP ─── */}
//       <section style={{ padding: "0", background: "#F3F3F3", overflow: "hidden" }}>
//         <div style={{ display: "flex", gap: 0 }}>
//           {[
//             { url: "https://images.unsplash.com/photo-1627556704302-624286467c65?w=600&q=80", cap: "Engineering Graduates" },
//             { url: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=600&q=80", cap: "Campus Celebrations" },
//             { url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80", cap: "Convocation Day" },
//             { url: "https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=600&q=80", cap: "Career Placements" },
//           ].map((item, i) => (
//             <div key={i} style={{ flex: 1, position: "relative", overflow: "hidden", height: 200 }}>
//               <img src={item.url} alt={item.cap} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "sepia(25%) saturate(0.85)", transition: "transform 0.6s ease" }}
//                 onMouseEnter={e => e.currentTarget.style.transform = "scale(1.08)"}
//                 onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"} />
//               <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(100,70,10,0.6) 0%, transparent 55%)" }} />
//               <div style={{ position: "absolute", bottom: 14, left: 14, fontFamily: "'Lato', sans-serif", fontSize: 11, fontWeight: 700, color: "#FFFDF5", letterSpacing: 2, textTransform: "uppercase" }}>{item.cap}</div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ─── ABOUT ─── */}
//       <section style={{ padding: "90px 32px", background: offWhite }}>
//         <div style={{ maxWidth: 1100, margin: "0 auto" }}>
//           <div className="about-grid" style={{ display: "flex", gap: 70, alignItems: "center" }}>
//             <div style={{ flex: "0 0 44%", position: "relative" }}>
//               <div style={{ borderRadius: 18, overflow: "hidden", boxShadow: "0 30px 60px rgba(100,70,10,0.14)", border: "1px solid rgba(139,105,20,0.12)" }}>
//                 <img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&q=80" alt="Graduate Students" style={{ width: "100%", height: 380, objectFit: "cover", display: "block", filter: "sepia(15%) saturate(0.9)" }} />
//                 <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(100,70,10,0.55) 0%, transparent 55%)" }} />
//                 <div style={{ position: "absolute", bottom: 24, left: 24, display: "flex", gap: 12 }}>
//                   {[{ n: "2015", l: "Founded" }, { n: "10K+", l: "Graduates" }].map(b => (
//                     <div key={b.l} style={{ background: "rgba(255,253,245,0.93)", borderRadius: 10, padding: "10px 18px", backdropFilter: "blur(8px)", border: "1px solid rgba(139,105,20,0.2)" }}>
//                       <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: gold }}>{b.n}</div>
//                       <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 11, color: "#9A7C50" }}>{b.l}</div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//               <div style={{ position: "absolute", top: -18, right: -18, width: 72, height: 72, borderRadius: "50%", border: "2px dashed rgba(139,105,20,0.25)", animation: "rotateDash 18s linear infinite" }} />
//             </div>

//             <div style={{ flex: 1 }}>
//               <span className="section-label">Our Mission</span>
//               <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 700, color: "#3A2A0A", lineHeight: 1.15, marginBottom: 20 }}>
//                 Built for Graduates,<br /><span style={{ color: gold, fontStyle: "italic" }}>by Graduates</span>
//               </h2>
//               <p style={{ fontFamily: "'Lato', sans-serif", color: "#7A5C30", lineHeight: 1.85, fontSize: 15.5, marginBottom: 16 }}>
//                 Operation Yuva Sankalp was built from a single belief — every Indian graduate deserves the right career guidance, regardless of their stream, college, or city.
//               </p>
//               <p style={{ fontFamily: "'Lato', sans-serif", color: "#7A5C30", lineHeight: 1.85, fontSize: 15.5, marginBottom: 28 }}>
//                 Under the visionary leadership of <strong style={{ color: "#3A2A0A" }}>CEO Saran Sir</strong>, we've built India's most comprehensive graduate career ecosystem — connecting fresh graduates with the right tools, mentors, and opportunities.
//               </p>
//               <div style={{ background: "linear-gradient(135deg, #FBF2DC, #F5E8C4)", border: "1px solid rgba(139,105,20,0.2)", borderRadius: 14, padding: "18px 22px", display: "flex", alignItems: "center", gap: 16 }}>
//                 <div style={{ width: 52, height: 52, borderRadius: "50%", background: `linear-gradient(135deg, ${gold}, ${darkGold})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFDF5", fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 20, flexShrink: 0 }}>S</div>
//                 <div>
//                   <div style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#3A2A0A", fontSize: 15 }}>Saran Sir</div>
//                   <div style={{ fontFamily: "'Lato', sans-serif", color: gold, fontSize: 12, fontWeight: 700, marginBottom: 4, letterSpacing: 0.5 }}>Founder & CEO</div>
//                   <div style={{ fontFamily: "'Playfair Display', serif", color: "#9A7C50", fontSize: 13, fontStyle: "italic" }}>"Every graduate deserves a champion in their corner."</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ─── SERVICES ─── */}
//       <section style={{ padding: "90px 32px", background: "#FBF4E0" }}>
//         <div style={{ maxWidth: 1200, margin: "0 auto" }}>
//           <div style={{ textAlign: "center", marginBottom: 56 }}>
//             <span className="section-label">For Graduates Only</span>
//             <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 44, fontWeight: 700, color: "#3A2A0A", marginBottom: 12 }}>Graduate Career Services</h2>
//             <p style={{ fontFamily: "'Lato', sans-serif", color: "#9A7C50", fontSize: 16, maxWidth: 500, margin: "0 auto" }}>Every tool is crafted specifically for Indian graduates at every stage of their career journey.</p>
//           </div>
//           <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 22 }}>
//             {SERVICES.map((svc) => (
//               <div key={svc.title} className="svc-card" style={{ background: offWhite, borderRadius: 16, padding: "28px 22px", border: "1px solid rgba(139,105,20,0.12)", position: "relative", overflow: "hidden" }}>
//                 <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2.5, background: `linear-gradient(90deg, ${svc.accent}, transparent)` }} />
//                 <div style={{ width: 50, height: 50, borderRadius: 12, background: `rgba(139,105,20,0.08)`, border: `1px solid rgba(139,105,20,0.12)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 14 }}>{svc.icon}</div>
//                 <h3 style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#3A2A0A", fontSize: 15, marginBottom: 8 }}>{svc.title}</h3>
//                 <p style={{ fontFamily: "'Lato', sans-serif", color: "#9A7C50", fontSize: 13, lineHeight: 1.7 }}>{svc.desc}</p>
//                 <div style={{ marginTop: 14, fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 12, color: gold, cursor: "pointer", letterSpacing: 0.5 }}>Explore →</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ─── GRADUATE PHOTO FEATURE ─── */}
//       <section style={{ padding: "80px 32px", background: offWhite }}>
//         <div style={{ maxWidth: 1100, margin: "0 auto" }}>
//           <div style={{ textAlign: "center", marginBottom: 48 }}>
//             <span className="section-label">Graduate Community</span>
//             <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, fontWeight: 700, color: "#3A2A0A" }}>Thousands of Graduates,<br /><span style={{ color: gold, fontStyle: "italic" }}>One Community</span></h2>
//           </div>
//           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
//             <div style={{ borderRadius: 18, overflow: "hidden", boxShadow: "0 16px 40px rgba(100,70,10,0.12)", border: "1px solid rgba(139,105,20,0.1)" }}>
//               <img src="https://images.unsplash.com/photo-1627556704302-624286467c65?w=700&q=80" alt="Indian graduates celebrating" style={{ width: "100%", height: 280, objectFit: "cover", filter: "sepia(15%) saturate(0.9)", display: "block" }} />
//             </div>
//             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
//               {[
//                 { url: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=400&q=80", cap: "Convocation" },
//                 { url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&q=80", cap: "Placements" },
//                 { url: "https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=400&q=80", cap: "Mentoring" },
//                 { url: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=400&q=80", cap: "Counseling" },
//               ].map(({ url, cap }) => (
//                 <div key={cap} style={{ borderRadius: 12, overflow: "hidden", position: "relative", boxShadow: "0 8px 20px rgba(100,70,10,0.1)", border: "1px solid rgba(139,105,20,0.1)" }}>
//                   <img src={url} alt={cap} style={{ width: "100%", height: 130, objectFit: "cover", filter: "sepia(20%) saturate(0.85)", display: "block" }} />
//                   <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(100,70,10,0.5) 0%, transparent 50%)" }} />
//                   <div style={{ position: "absolute", bottom: 10, left: 12, fontFamily: "'Lato', sans-serif", fontSize: 11, fontWeight: 700, color: "#FFFDF5", letterSpacing: 1.5, textTransform: "uppercase" }}>{cap}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ─── TESTIMONIALS ─── */}
//       <section style={{ padding: "90px 32px", background: "#FBF4E0" }}>
//         <div style={{ maxWidth: 1100, margin: "0 auto" }}>
//           <div style={{ textAlign: "center", marginBottom: 56 }}>
//             <span className="section-label">Graduate Success Stories</span>
//             <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 700, color: "#3A2A0A", marginBottom: 10 }}>What Graduates Say</h2>
//             <p style={{ fontFamily: "'Lato', sans-serif", color: "#9A7C50", fontSize: 16 }}>Real journeys from graduates we've helped transform.</p>
//           </div>
//           <div style={{ display: "flex", gap: 18, justifyContent: "center", overflow: "hidden" }}>
//             {TESTIMONIALS.map((t, i) => {
//               const active = i === activeTestimonial;
//               return (
//                 <div key={t.name} style={{ flex: "0 0 230px", background: active ? `linear-gradient(135deg, #F88401, #6B4C2A)` : offWhite, borderRadius: 18, padding: "28px 22px", border: active ? "none" : "1px solid rgba(139,105,20,0.15)", transform: active ? "scale(1.06)" : "scale(0.93)", opacity: active ? 1 : 0.52, transition: "all 0.55s cubic-bezier(0.34,1,0.64,1)", boxShadow: active ? "0 24px 50px rgba(139,105,20,0.25)" : "none" }}>
//                   <div style={{ width: 54, height: 54, borderRadius: "50%", background: active ? "rgba(255,253,245,0.18)" : `linear-gradient(135deg, ${gold}, ${darkGold})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 18, color: "#FFFDF5", margin: "0 auto 18px", border: active ? "2px solid rgba(255,253,245,0.3)" : "none" }}>{t.initials}</div>
//                   <p style={{ fontFamily: "'Lato', sans-serif", fontSize: 13, lineHeight: 1.8, color: active ? "rgba(255,253,245,0.88)" : "#7A5C30", textAlign: "center", marginBottom: 18, fontStyle: "italic" }}>"{t.quote}"</p>
//                   <div style={{ textAlign: "center" }}>
//                     <div style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 14, color: active ? "#FFFDF5" : "#3A2A0A" }}>{t.name}</div>
//                     <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 12, color: active ? "rgba(255,253,245,0.55)" : "#9A7C50", marginTop: 3 }}>{t.role}</div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//           <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 30 }}>
//             {TESTIMONIALS.map((_, i) => (
//               <button key={i} onClick={() => setActiveTestimonial(i)} style={{ width: i === activeTestimonial ? 28 : 9, height: 9, borderRadius: 5, border: "none", background: i === activeTestimonial ? gold : "rgba(139,105,20,0.2)", cursor: "pointer", transition: "all 0.35s" }} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ─── CTA BANNER ─── */}
//       <section style={{ padding: "80px 32px", background: `linear-gradient(135deg, #F3F3F3 0%, #EDD9A3 100%)`, borderTop: "1px solid rgba(139,105,20,0.15)", borderBottom: "1px solid rgba(139,105,20,0.15)" }}>
//         <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
//           <span style={{ fontFamily: "'Lato', sans-serif", fontSize: 10.5, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: gold, display: "block", marginBottom: 14 }}>Exclusively for Graduates</span>
//           <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 44, fontWeight: 700, color: "#3A2A0A", marginBottom: 16, lineHeight: 1.2 }}>Your Graduate Career<br /><span style={{ color: gold, fontStyle: "italic" }}>Starts Right Here</span></h2>
//           <p style={{ fontFamily: "'Lato', sans-serif", color: "#7A5C30", fontSize: 16.5, lineHeight: 1.75, marginBottom: 38 }}>Join 10,000+ Indian graduates who found clarity, direction, and success through Operation Yuva Sankalp's graduate-first platform.</p>
//           <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
//             <button className="btn-gold" onClick={() => setAuthModal("register")} style={{ padding: "16px 44px", fontSize: 15 }}>Register as Graduate →</button>
//             <button className="btn-outline-cream" onClick={() => setAuthModal("login")} style={{ padding: "15px 38px", fontSize: 15 }}>Log In</button>
//           </div>
//         </div>
//       </section>

//       {/* ─── FOOTER ─── */}
//       <footer style={{ background: "#1A1006", padding: "60px 32px 28px" }}>
//         <div style={{ maxWidth: 1100, margin: "0 auto" }}>
//           <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1.5fr", gap: 60, marginBottom: 48 }}>
//             <div>
//               <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
//                 <div style={{ width: 36, height: 36, background: `linear-gradient(135deg, ${gold}, #A07820)`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17 }}>🎓</div>
//                 <div>
//                   <div style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 11, color: "#F3F3F3", letterSpacing: 2 }}>OPERATION YUVA</div>
//                   <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 9.5, color: "rgba(237,217,163,0.7)", letterSpacing: 2.5 }}>SANKALP</div>
//                 </div>
//               </div>
//               <p style={{ fontFamily: "'Lato', sans-serif", color: "rgba(245,230,200,0.4)", fontSize: 13.5, lineHeight: 1.85, maxWidth: 280, marginBottom: 10 }}>India's premier career platform built exclusively for graduates — from convocation to career.</p>
//               <p style={{ fontFamily: "'Lato', sans-serif", color: "rgba(237,217,163,0.5)", fontSize: 12, fontStyle: "italic", marginBottom: 24 }}>UG • PG • All Streams • All Colleges</p>
//               <div style={{ display: "flex", gap: 10 }}>
//                 {["f", "X", "in", "YT"].map(s => (
//                   <div key={s} style={{ width: 34, height: 34, borderRadius: 8, border: "1px solid rgba(139,105,20,0.25)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(245,230,200,0.4)", fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 12, cursor: "pointer", transition: "all 0.25s" }}
//                     onMouseEnter={e => { e.currentTarget.style.background = gold; e.currentTarget.style.borderColor = gold; e.currentTarget.style.color = "#FFFDF5"; }}
//                     onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(139,105,20,0.25)"; e.currentTarget.style.color = "rgba(245,230,200,0.4)"; }}>{s}</div>
//                 ))}
//               </div>
//             </div>

//             <div>
//               <h4 style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#F3F3F3", fontSize: 12, marginBottom: 18, letterSpacing: 2, textTransform: "uppercase" }}>Quick Links</h4>
//               {["About OYS", "Graduate Programs", "Career Tools", "Career Blogs", "Resource Library", "Contact", "Register Free"].map(l => (
//                 <a key={l} href="#" style={{ fontFamily: "'Lato', sans-serif", color: "rgba(245,230,200,0.38)", fontSize: 13.5, textDecoration: "none", display: "block", marginBottom: 10, transition: "color 0.25s" }}
//                   onMouseEnter={e => e.currentTarget.style.color = "#EDD9A3"}
//                   onMouseLeave={e => e.currentTarget.style.color = "rgba(245,230,200,0.38)"}>{l}</a>
//               ))}
//             </div>

//             <div>
//               <h4 style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#F3F3F3", fontSize: 12, marginBottom: 18, letterSpacing: 2, textTransform: "uppercase" }}>Contact</h4>
//               {[["📱", "+000 000 000"], ["✉️", "info@icpmonline.in"], ["🕐", "10 am — 7 pm"]].map(([icon, txt]) => (
//                 <div key={txt} style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "center" }}>
//                   <span style={{ fontSize: 13 }}>{icon}</span>
//                   <span style={{ fontFamily: "'Lato', sans-serif", color: "rgba(245,230,200,0.38)", fontSize: 13.5 }}>{txt}</span>
//                 </div>
//               ))}
//               <h4 style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#F3F3F3", fontSize: 12, marginTop: 26, marginBottom: 14, letterSpacing: 2, textTransform: "uppercase" }}>Graduate Newsletter</h4>
//               <div style={{ display: "flex", gap: 8 }}>
//                 <input placeholder="Your grad email" style={{ flex: 1, padding: "10px 12px", background: "rgba(139,105,20,0.1)", border: "1px solid rgba(139,105,20,0.25)", borderRadius: 8, color: "#F3F3F3", fontFamily: "'Lato', sans-serif", fontSize: 13, outline: "none" }} />
//                 <button className="btn-gold" style={{ padding: "10px 16px", fontSize: 13, borderRadius: 8 }}>Go</button>
//               </div>
//             </div>
//           </div>

//           <div style={{ borderTop: "1px solid rgba(139,105,20,0.15)", paddingTop: 22, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
//             <div style={{ display: "flex", gap: 22 }}>
//               {["Terms & Conditions", "Privacy Policy"].map(l => (
//                 <a key={l} href="#" style={{ fontFamily: "'Lato', sans-serif", color: "rgba(245,230,200,0.22)", fontSize: 12, textDecoration: "none" }}>{l}</a>
//               ))}
//             </div>
//             <div style={{ fontFamily: "'Lato', sans-serif", color: "rgba(245,230,200,0.18)", fontSize: 12 }}>
//               © 2024 Operation Yuva Sankalp — For Graduates. Powered by ICPM
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }
import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About Us", "Services", "Gallery", "Contact Us"];

const SERVICES = [
  { icon: "📄", title: "Resume Builder", desc: "Craft ATS-optimised graduate resumes that land interviews at top recruiters." },
  { icon: "🔔", title: "Job Alerts", desc: "Real-time graduate job openings and campus placement notifications." },
  { icon: "📱", title: "Career App", desc: "Your complete graduate career roadmap — accessible anytime, anywhere." },
  { icon: "⚡", title: "Crash Courses", desc: "Intensive short courses designed for graduates to master in-demand skills." },
  { icon: "📚", title: "E-Library", desc: "Curated study material handpicked for every graduate discipline." },
  { icon: "🎯", title: "Mock Tests", desc: "Smart mock exams and preparation tools for competitive graduate exams." },
  { icon: "🧭", title: "Career Counseling", desc: "One-on-one sessions with verified expert counselors for graduates." },
  { icon: "🪪", title: "Graduate Pass", desc: "Your digital access card to all OYS graduate resources and events." },
];

const TESTIMONIALS = [
  { name: "Priya Sharma", role: "Engineering Graduate, IIT Bombay", quote: "OYS transformed my career completely. The counseling sessions helped me choose the right postgrad path.", initials: "PS" },
  { name: "Rahul Verma", role: "MBA Graduate, IIM Calcutta", quote: "The resume builder and crash courses helped me land my dream placement within months of graduating.", initials: "RV" },
  { name: "Ananya Reddy", role: "B.Tech Graduate, BITS Pilani", quote: "The mock tests and e-library are incredible resources tailored exactly for graduates like me.", initials: "AR" },
  { name: "Kiran Patel", role: "B.Com Graduate, Mumbai University", quote: "OYS counseling helped me discover my passion for finance. Truly life-changing for fresh graduates.", initials: "KP" },
  { name: "Meera Nair", role: "BA Graduate, Delhi University", quote: "From campus to career — OYS made that transition smooth and full of clarity and confidence.", initials: "MN" },
];

const STATS = [
  { num: "200+", label: "Graduate Courses" },
  { num: "50+", label: "Expert Mentors" },
  { num: "10K+", label: "Graduates Helped" },
  { num: "98%", label: "Placement Rate" },
];

const GRAD_IMAGES = [
  "https://images.unsplash.com/photo-1627556704302-624286467c65?w=500&q=80",
  "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=500&q=80",
  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=500&q=80",
  "https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=500&q=80",
];

const UPDATES = [
  { icon: "🎓", text: "Scholarship Deadline Approaching" },
  { icon: "💼", text: "Career Fair 2025 — Register Now" },
  { icon: "🏢", text: "Placement Drive: Infosys & TCS Hiring" },
  { icon: "📢", text: "Latest Internship Openings" },
  { icon: "💻", text: "Upcoming Hackathon — Nov 15" },
  { icon: "🎯", text: "AI Crash Course Starting Soon" },
  { icon: "📄", text: "Resume Booster Tips Released" },
  { icon: "✅", text: "Mock Test Results Published" },
];

const ORANGE = "#E8650A";
const DARK_ORANGE = "#C9520A";

// ─── AUTH MODAL ───────────────────────────────────────────────────────────────
function AuthModal({ mode, onClose }) {
  const [step, setStep] = useState("input");
  const [authMode, setAuthMode] = useState(mode);
  const [input, setInput] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const otpRefs = useRef([]);
  const isEmail = input.includes("@");
  const fd = (ms) => new Promise(r => setTimeout(r, ms));

  const handleSendOtp = async () => {
    if (!input.trim()) { setError("Please enter your email or phone."); return; }
    if (!isEmail && !/^\d{10}$/.test(input.replace(/\s/g,""))) { setError("Enter a valid 10-digit phone or email."); return; }
    setError(""); setLoading(true); await fd(1200); setLoading(false); setStep("otp");
  };
  const handleOtpChange = (val, idx) => {
    const d = [...otp]; d[idx] = val.replace(/\D/,"").slice(-1); setOtp(d);
    if (val && idx < 5) otpRefs.current[idx+1]?.focus();
  };
  const handleOtpKeyDown = (e, idx) => { if (e.key==="Backspace" && !otp[idx] && idx>0) otpRefs.current[idx-1]?.focus(); };
  const handleVerifyOtp = async () => {
    if (otp.join("").length<6) { setError("Enter the 6-digit OTP."); return; }
    setError(""); setLoading(true); await fd(1000); setLoading(false);
    authMode==="register" ? setStep("password") : setStep("done");
  };
  const handleSetPassword = async () => {
    if (password.length<6) { setError("Password must be at least 6 characters."); return; }
    if (authMode==="register" && password!==confirmPassword) { setError("Passwords do not match."); return; }
    setError(""); setLoading(true); await fd(1200); setLoading(false); setStep("done");
  };

  const inp = { width:"100%", padding:"12px 14px", border:"2px solid #eee", borderRadius:10, fontSize:14, fontFamily:"sans-serif", outline:"none", boxSizing:"border-box", color:"#222" };
  const btnPrimary = { width:"100%", padding:14, background:`linear-gradient(135deg,${ORANGE},${DARK_ORANGE})`, color:"#fff", border:"none", borderRadius:10, fontWeight:700, fontSize:15, cursor:"pointer", fontFamily:"sans-serif", marginTop:20 };
  const btnGhost = { width:"100%", padding:12, background:"transparent", color:"#888", border:"none", cursor:"pointer", fontFamily:"sans-serif", fontSize:13, marginTop:10 };

  return (
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:2000,display:"flex",alignItems:"center",justifyContent:"center",padding:20,backdropFilter:"blur(4px)"}}>
      <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:20,width:"100%",maxWidth:420,overflow:"hidden",boxShadow:"0 40px 80px rgba(0,0,0,0.25)"}}>
        <div style={{background:`linear-gradient(135deg,${ORANGE},${DARK_ORANGE})`,padding:"28px 32px 24px",position:"relative"}}>
          <button onClick={onClose} style={{position:"absolute",top:16,right:16,background:"rgba(255,255,255,0.2)",border:"none",color:"#fff",width:32,height:32,borderRadius:"50%",cursor:"pointer",fontSize:16}}>×</button>
          <div style={{fontSize:28,marginBottom:8}}>🎓</div>
          <h2 style={{color:"#fff",fontFamily:"Georgia,serif",fontSize:22,fontWeight:700,margin:0}}>
            {step==="done"?"Welcome, Graduate!":authMode==="register"?"Create Account":"Welcome Back"}
          </h2>
          <p style={{color:"rgba(255,255,255,0.75)",fontSize:13,margin:"6px 0 0",fontFamily:"sans-serif"}}>
            {step==="input"&&"Enter your email or phone to continue"}
            {step==="otp"&&`OTP sent to ${input}`}
            {step==="password"&&(authMode==="register"?"Set a secure password":"Enter your password")}
            {step==="done"&&"Your graduate career journey begins now!"}
          </p>
          {step!=="done"&&(
            <div style={{display:"flex",gap:6,marginTop:16}}>
              {["input","otp","password"].map((s,i)=>(
                <div key={s} style={{height:3,flex:1,borderRadius:2,background:["input","otp","password"].indexOf(step)>=i?"#fff":"rgba(255,255,255,0.3)",transition:"background 0.3s"}}/>
              ))}
            </div>
          )}
        </div>
        <div style={{padding:"28px 32px 32px"}}>
          {error&&<div style={{background:"#fff5ee",border:"1px solid #fcc",color:"#c0390b",padding:"10px 14px",borderRadius:10,fontSize:13,marginBottom:16,fontFamily:"sans-serif"}}>{error}</div>}
          {step==="input"&&(<>
            <label style={{display:"block",fontSize:13,fontWeight:600,color:"#222",marginBottom:6,fontFamily:"sans-serif"}}>Email or Phone Number</label>
            <input style={inp} placeholder="e.g. priya@gmail.com or 9876543210" value={input} onChange={e=>{setInput(e.target.value);setError("");}} onKeyDown={e=>e.key==="Enter"&&handleSendOtp()} autoFocus/>
            <button style={{...btnPrimary,opacity:loading?0.7:1}} onClick={handleSendOtp} disabled={loading}>{loading?"Sending OTP…":"Send OTP →"}</button>
            <p style={{textAlign:"center",marginTop:16,fontSize:13,color:"#888",fontFamily:"sans-serif"}}>
              {authMode==="register"?"Already a member? ":"New graduate? "}
              <span onClick={()=>{setAuthMode(authMode==="register"?"login":"register");setError("");}} style={{color:ORANGE,fontWeight:700,cursor:"pointer",textDecoration:"underline"}}>{authMode==="register"?"Log in":"Register Free"}</span>
            </p>
          </>)}
          {step==="otp"&&(<>
            <label style={{display:"block",fontSize:13,fontWeight:600,color:"#222",marginBottom:6,fontFamily:"sans-serif"}}>Enter 6-digit OTP</label>
            <div style={{display:"flex",gap:8,marginTop:4,marginBottom:8}}>
              {otp.map((d,i)=>(
                <input key={i} ref={el=>otpRefs.current[i]=el} value={d} maxLength={1} onChange={e=>handleOtpChange(e.target.value,i)} onKeyDown={e=>handleOtpKeyDown(e,i)}
                  style={{width:48,height:52,textAlign:"center",fontSize:22,fontWeight:700,fontFamily:"monospace",border:"2px solid",borderColor:d?ORANGE:"#ddd",borderRadius:10,outline:"none",color:ORANGE}}/>
              ))}
            </div>
            <p style={{fontSize:12,color:"#999",fontFamily:"sans-serif",marginBottom:20}}>Didn't receive it? <span style={{color:ORANGE,fontWeight:700,cursor:"pointer"}} onClick={()=>setOtp(["","","","","",""])}>Resend OTP</span></p>
            <button style={{...btnPrimary,marginTop:0,opacity:loading?0.7:1}} onClick={handleVerifyOtp} disabled={loading}>{loading?"Verifying…":"Verify OTP →"}</button>
            <button style={btnGhost} onClick={()=>{setStep("input");setOtp(["","","","","",""]);setError("");}}>← Back</button>
          </>)}
          {step==="password"&&(<>
            <label style={{display:"block",fontSize:13,fontWeight:600,color:"#222",marginBottom:6,fontFamily:"sans-serif"}}>{authMode==="register"?"Create Password":"Enter Password"}</label>
            <input style={inp} type="password" placeholder="Minimum 6 characters" value={password} onChange={e=>{setPassword(e.target.value);setError("");}}/>
            {authMode==="register"&&(<>
              <label style={{display:"block",fontSize:13,fontWeight:600,color:"#222",marginTop:14,marginBottom:6,fontFamily:"sans-serif"}}>Confirm Password</label>
              <input style={inp} type="password" placeholder="Re-enter password" value={confirmPassword} onChange={e=>{setConfirmPassword(e.target.value);setError("");}}/>
            </>)}
            <button style={{...btnPrimary,opacity:loading?0.7:1}} onClick={handleSetPassword} disabled={loading}>{loading?"Setting up…":authMode==="register"?"Create Account →":"Log In →"}</button>
            <button style={btnGhost} onClick={()=>{setStep("otp");setPassword("");setConfirmPassword("");setError("");}}>← Back</button>
          </>)}
          {step==="done"&&(
            <div style={{textAlign:"center",padding:"10px 0 0"}}>
              <div style={{fontSize:56,marginBottom:12}}>🎉</div>
              <p style={{fontFamily:"sans-serif",color:"#444",lineHeight:1.6,fontSize:15,marginBottom:28}}>{authMode==="register"?"Your graduate account is ready. Begin your career transformation!":"You're logged in. Your career dashboard awaits."}</p>
              <button style={{...btnPrimary,marginTop:0}} onClick={()=>{window.open("https://oys1-rn2w.vercel.app/","_blank");onClose();}}>Open My Dashboard →</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── ANIMATED COMPASS ─────────────────────────────────────────────────────────
function AnimatedCompass() {
  const [angle, setAngle] = useState(0);
  const [imgIndex, setImgIndex] = useState(0);
  const raf = useRef(null);
  const start = useRef(null);

  useEffect(() => {
    const animate = ts => {
      if (!start.current) start.current = ts;
      setAngle(Math.sin((ts - start.current) / 2000) * 22);
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setImgIndex(p => (p+1) % GRAD_IMAGES.length), 3000);
    return () => clearInterval(t);
  }, []);

  const chips = [
    { label:"Engineering Grads", angle:-125, dist:178 },
    { label:"MBA Graduates", angle:-55, dist:178 },
    { label:"Arts & Commerce", angle:125, dist:178 },
    { label:"Science Grads", angle:55, dist:178 },
  ];

  return (
    <div style={{position:"relative",width:390,height:390,flexShrink:0}}>
      {/* Outer rotating tick ring */}
      <div style={{position:"absolute",inset:0,borderRadius:"50%",border:"1.5px solid rgba(232,101,10,0.3)",animation:"outerSpin 30s linear infinite"}}>
        {Array.from({length:36}).map((_,i)=>(
          <div key={i} style={{position:"absolute",top:"50%",left:"50%",width:i%9===0?3:i%3===0?2:1.5,height:i%9===0?20:i%3===0?12:8,background:i%9===0?"rgba(232,101,10,0.85)":i%3===0?"rgba(232,101,10,0.4)":"rgba(232,101,10,0.18)",transformOrigin:"top center",transform:`rotate(${i*10}deg) translateX(-50%) translateY(${-(195-(i%9===0?20:10))}px)`}}/>
        ))}
        {[["N","top",10,true],["S","bottom",10,false],["E","right",8,false],["W","left",8,false]].map(([d,side,offset,isN])=>(
          <div key={d} style={{position:"absolute",[side]:offset,left:["top","bottom"].includes(side)?"50%":undefined,transform:["top","bottom"].includes(side)?"translateX(-50%)":undefined,fontFamily:"Georgia,serif",fontWeight:700,fontSize:14,color:isN?ORANGE:"rgba(232,101,10,0.45)",letterSpacing:1}}>{d}</div>
        ))}
      </div>
      {/* Inner dashed ring */}
      <div style={{position:"absolute",top:24,left:24,right:24,bottom:24,borderRadius:"50%",border:"1px dashed rgba(232,101,10,0.2)"}}/>
      {/* Compass needle */}
      <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",zIndex:3}}>
        <svg width="90" height="90" viewBox="0 0 90 90" style={{transform:`rotate(${angle}deg)`,transition:"transform 0.05s linear",filter:"drop-shadow(0 2px 8px rgba(232,101,10,0.4))"}}>
          <polygon points="45,6 51,45 45,38 39,45" fill={ORANGE}/>
          <polygon points="45,84 51,45 45,52 39,45" fill="rgba(232,101,10,0.3)"/>
          <circle cx="45" cy="45" r="7" fill="#fff" stroke={ORANGE} strokeWidth="2.5"/>
          <circle cx="45" cy="45" r="3" fill={ORANGE}/>
        </svg>
      </div>
      {/* Center photo crossfade */}
      <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:215,height:215,borderRadius:"50%",overflow:"hidden",border:"3px solid rgba(232,101,10,0.35)",boxShadow:"0 8px 32px rgba(232,101,10,0.22)",zIndex:2}}>
        {GRAD_IMAGES.map((img,i)=>(
          <img key={img} src={img} alt="Graduate" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",opacity:i===imgIndex?1:0,transition:"opacity 1.2s ease"}}/>
        ))}
        <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(232,101,10,0.7) 0%,transparent 55%)"}}/>
        <div style={{position:"absolute",bottom:0,left:0,right:0,textAlign:"center",padding:"0 0 16px"}}>
          <div style={{fontFamily:"Georgia,serif",fontWeight:700,fontSize:12,color:"#fff",letterSpacing:2.5,textTransform:"uppercase"}}>Graduates</div>
        </div>
      </div>
      {/* Floating chips */}
      {chips.map(({label,angle:a,dist})=>{
        const rad=(a*Math.PI)/180;
        return (
          <div key={label} style={{position:"absolute",top:`calc(50% + ${Math.sin(rad)*dist}px)`,left:`calc(50% + ${Math.cos(rad)*dist}px)`,transform:"translate(-50%,-50%)",background:"rgba(255,255,255,0.95)",border:"1px solid rgba(232,101,10,0.3)",borderRadius:20,padding:"5px 13px",fontFamily:"sans-serif",fontSize:10.5,color:DARK_ORANGE,fontWeight:700,whiteSpace:"nowrap",boxShadow:"0 2px 12px rgba(232,101,10,0.12)",zIndex:4}}>
            {label}
          </div>
        );
      })}
    </div>
  );
}

// ─── UPDATES PANEL ────────────────────────────────────────────────────────────
function UpdatesPanel({ onClose }) {
  return (
    <div style={{position:"fixed",top:68,right:0,width:310,background:"#fff",boxShadow:"-4px 4px 30px rgba(0,0,0,0.12)",zIndex:900,borderLeft:`3px solid ${ORANGE}`,borderBottom:`3px solid ${ORANGE}`,borderBottomLeftRadius:12,maxHeight:"calc(100vh - 68px)",overflowY:"auto"}}>
      <div style={{background:ORANGE,padding:"14px 18px",display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0}}>
        <h3 style={{color:"#fff",fontFamily:"Georgia,serif",fontSize:16,fontWeight:700,margin:0}}>Latest Updates</h3>
        <button onClick={onClose} style={{background:"rgba(255,255,255,0.25)",border:"none",color:"#fff",width:26,height:26,borderRadius:"50%",cursor:"pointer",fontSize:14}}>×</button>
      </div>
      {[...UPDATES,...UPDATES].map((u,i)=>(
        <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 18px",borderBottom:"1px solid #f5f5f5",cursor:"pointer",transition:"background 0.2s"}}
          onMouseEnter={e=>e.currentTarget.style.background="#fff8f5"}
          onMouseLeave={e=>e.currentTarget.style.background="#fff"}>
          <span style={{fontSize:16}}>{u.icon}</span>
          <span style={{fontFamily:"sans-serif",fontSize:13,color:"#333",lineHeight:1.4}}>{u.text}</span>
        </div>
      ))}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [authModal, setAuthModal] = useState(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [heroVisible, setHeroVisible] = useState(false);
  const [showUpdates, setShowUpdates] = useState(false);

  useEffect(() => {
    setTimeout(() => setHeroVisible(true), 100);
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p+1) % TESTIMONIALS.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{fontFamily:"Georgia,serif",background:"#fff",overflowX:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=Open+Sans:wght@400;600;700&display=swap');
        *{margin:0;padding:0;box-sizing:border-box;}
        html{scroll-behavior:smooth;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
        @keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
        @keyframes outerSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes rotateDash{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes heroZoom{from{transform:scale(1.06)}to{transform:scale(1)}}

        .nav-link{font-family:'Open Sans',sans-serif;font-size:14px;font-weight:600;color:#333;text-decoration:none;padding:6px 0;position:relative;transition:color 0.25s;}
        .nav-link::after{content:'';position:absolute;bottom:-2px;left:0;width:0;height:2px;background:#E8650A;transition:width 0.3s;}
        .nav-link:hover{color:#E8650A;}
        .nav-link:hover::after{width:100%;}
        .nav-link-white{font-family:'Open Sans',sans-serif;font-size:14px;font-weight:600;color:rgba(255,255,255,0.88);text-decoration:none;padding:6px 0;transition:color 0.25s;}
        .nav-link-white:hover{color:#fff;}

        .svc-card{transition:transform 0.32s cubic-bezier(0.34,1.56,0.64,1),box-shadow 0.32s;cursor:pointer;}
        .svc-card:hover{transform:translateY(-10px) scale(1.025);box-shadow:0 24px 48px rgba(232,101,10,0.13);}

        .btn-orange{background:linear-gradient(135deg,#E8650A,#C9520A);color:#fff;border:none;padding:11px 26px;border-radius:7px;font-family:'Open Sans',sans-serif;font-weight:700;font-size:14px;cursor:pointer;transition:all 0.25s;letter-spacing:0.3px;}
        .btn-orange:hover{background:linear-gradient(135deg,#C9520A,#B04508);transform:translateY(-1px);box-shadow:0 6px 20px rgba(232,101,10,0.35);}
        .btn-white{background:#fff;color:#E8650A;border:none;padding:11px 26px;border-radius:7px;font-family:'Open Sans',sans-serif;font-weight:700;font-size:14px;cursor:pointer;transition:all 0.25s;}
        .btn-white:hover{background:#fff3ee;transform:translateY(-1px);}
        .btn-outline-orange{background:transparent;color:#E8650A;border:2px solid #E8650A;padding:10px 24px;border-radius:7px;font-family:'Open Sans',sans-serif;font-weight:700;font-size:14px;cursor:pointer;transition:all 0.25s;}
        .btn-outline-orange:hover{background:#E8650A;color:#fff;}

        .section-label{font-family:'Open Sans',sans-serif;font-size:10.5px;font-weight:700;letter-spacing:4px;text-transform:uppercase;color:#E8650A;margin-bottom:10px;display:block;}
        .hero-float{animation:floatY 7s ease-in-out infinite;}
        .hero-img{animation:heroZoom 1.2s ease both;}

        @media(max-width:768px){
          .hero-grid{flex-direction:column!important;}
          .hero-right{display:none!important;}
          .services-grid{grid-template-columns:1fr 1fr!important;}
          .footer-grid{grid-template-columns:1fr!important;gap:40px!important;}
          .about-grid{flex-direction:column!important;}
          .stats-row{grid-template-columns:1fr 1fr!important;}
          .nav-desktop{display:none!important;}
        }
      `}</style>

      {authModal && <AuthModal mode={authModal} onClose={() => setAuthModal(null)} />}
      {showUpdates && <UpdatesPanel onClose={() => setShowUpdates(false)} />}

      {/* ─── NAVBAR ─── */}
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:1000,background:scrolled?"rgba(241, 236, 236, 0.98)":"transparent",backdropFilter:scrolled?"blur(18px)":"none",borderBottom:scrolled?"1px solid rgba(227, 227, 218, 0.15)":"none",transition:"all 0.35s ease",padding:"0 28px"}}>
        <div style={{maxWidth:1280,margin:"0 auto",height:68,display:"flex",alignItems:"center",justifyContent:"space-between",gap:20}}>
          {/* Logo */}
          <div style={{display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
            <div style={{width:44,height:44,background:"linear-gradient(135deg,#E8650A,#C9520A)",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>🎓</div>
            <div>
              <div style={{fontFamily:"'Open Sans',sans-serif",fontWeight:700,fontSize:13,color:scrolled?"#f1ece9":"#d00909",letterSpacing:0.5,lineHeight:1.2,textShadow:scrolled?"none":"0 1px 4px rgba(0,0,0,0.3)"}}>Operation Yuva</div>
              <div style={{fontFamily:"'Open Sans',sans-serif",fontWeight:700,fontSize:13,color:scrolled?"#cba183":"#933434",textShadow:scrolled?"none":"0 1px 4px rgba(0,0,0,0.3)"}}>Sankalp</div>
            </div>
          </div>

          {/* Nav links */}
          <div className="nav-desktop" style={{display:"flex",gap:28,flex:1,justifyContent:"center"}}>
            {NAV_LINKS.map(l => <a key={l} href="#" className={scrolled?"nav-link":"nav-link-white"}>{l}</a>)}
          </div>  

          {/* Right: bell + Log In + Register */}
          <div style={{display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
            <button onClick={() => setShowUpdates(v => !v)} style={{position:"relative",background:"transparent",border:"none",cursor:"pointer",fontSize:20,color:scrolled?"#555":"#fff",padding:"6px 8px",display:"flex",alignItems:"center"}}>
              🔔
              <span style={{position:"absolute",top:2,right:2,background:"#ede8e4",color:"#f56200",fontSize:9,fontFamily:"sans-serif",fontWeight:700,width:17,height:17,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid #fff"}}>10</span>
            </button>
            <button className={scrolled?"btn-outline-orange":"btn-white"} style={{padding:"9px 20px"}} onClick={() => setAuthModal("login")}>Log In</button>
            <button className="btn-orange" onClick={() => setAuthModal("register")}>Register</button>
          </div>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section style={{minHeight:"100vh",position:"relative",overflow:"hidden",display:"flex",alignItems:"center",padding:"100px 32px 60px"}}>
        <div style={{position:"absolute",inset:0}}>
          <img className="hero-img" src="https://www.shutterstock.com/image-photo/indian-students-class-room-hyderabad-260nw-2690093841.jpg" alt="Graduates" style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"center 30%"}}/>
          <div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,rgba(159, 160, 154, 0.9) 100%)"}}/>
          <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(rgba(255,255,255,0.08) 1px,transparent 1px)",backgroundSize:"28px 28px"}}/>
        </div>

        <div style={{maxWidth:1200,margin:"0 auto",width:"100%",display:"flex",alignItems:"center",gap:60,position:"relative",zIndex:1}} className="hero-grid">
          <div style={{flex:1,opacity:heroVisible?1:0,transform:heroVisible?"translateY(0)":"translateY(30px)",transition:"all 1s cubic-bezier(0.34,1.2,0.64,1)"}}>
            <span style={{fontFamily:"'Open Sans',sans-serif",fontSize:10.5,fontWeight:700,letterSpacing:4,textTransform:"uppercase",color:"rgba(255,255,255,0.72)",display:"block",marginBottom:14}}>India's #1 Graduate Career Platform</span>
            <h1 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"clamp(36px,4.5vw,62px)",fontWeight:800,color:"#a84716",lineHeight:1.1,marginBottom:20}}>
              Empowering Graduates<br/>
              <span style={{fontStyle:"italic",color:"#a84716"}}>for a Brighter Tomorrow</span>
            </h1>
            <p style={{fontFamily:"'Open Sans',sans-serif",color:"#a84716",fontSize:17,lineHeight:1.8,maxWidth:520,marginBottom:14}}>
              Operation Yuva Sankalp helps graduates grow through skill development, career counselling, and placement support.
            </p>
            <p style={{fontFamily:"'Open Sans',sans-serif",color:"#a84716",fontSize:13.5,lineHeight:1.7,maxWidth:500,marginBottom:36,fontStyle:"italic"}}>
              UG • PG • B.Tech • MBA • BA • B.Com • B.Sc — All Graduate Streams
            </p>
            <div style={{display:"flex",gap:14,flexWrap:"wrap",marginBottom:52}}>
              <button className="btn-white" onClick={() => setAuthModal("register")} style={{padding:"15px 40px",fontSize:15}}>Get Started Free →</button>
              <button style={{background:"transparent",color:"#fff",border:"2px solid rgba(255,255,255,0.5)",padding:"14px 32px",borderRadius:7,fontFamily:"'Open Sans',sans-serif",fontWeight:700,fontSize:15,cursor:"pointer",transition:"all 0.25s"}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor="#fff";e.currentTarget.style.background="rgba(255,255,255,0.1)";}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.5)";e.currentTarget.style.background="transparent";}}>Watch Demo ▶</button>
            </div>
            <div className="stats-row" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,paddingTop:22,borderTop:"1px solid rgba(255,255,255,0.2)"}}>
              {STATS.map((s,i)=>(
                <div key={s.label} style={{animation:"fadeUp 0.8s ease both",animationDelay:`${0.3+i*0.1}s`}}>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:30,fontWeight:800,color:"#fff",lineHeight:1}}>{s.num}</div>
                  <div style={{fontFamily:"'Open Sans',sans-serif",fontSize:10.5,color:"rgba(255,255,255,0.55)",letterSpacing:1,textTransform:"uppercase",marginTop:4}}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-right hero-float" style={{flex:"0 0 420px",display:"flex",alignItems:"center",justifyContent:"center",opacity:heroVisible?1:0,transition:"opacity 1.4s ease 0.4s"}}>
            <AnimatedCompass/>
          </div>
        </div>

        <div style={{position:"absolute",bottom:28,left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:6,animation:"floatY 2.8s ease-in-out infinite",zIndex:1}}>
          <div style={{width:1.5,height:36,background:"linear-gradient(to bottom,rgba(255,255,255,0.5),transparent)",borderRadius:2}}/>
          <div style={{fontFamily:"'Open Sans',sans-serif",fontSize:9,color:"rgba(255,255,255,0.4)",letterSpacing:3.5,textTransform:"uppercase"}}>Scroll</div>
        </div>
      </section>

      {/* ─── MARQUEE ─── */}
      <div style={{background:ORANGE,padding:"10px 0",overflow:"hidden",borderTop:`2px solid ${DARK_ORANGE}`}}>
        <div style={{display:"flex",animation:"marquee 22s linear infinite",width:"200%"}}>
          {[...UPDATES,...UPDATES,...UPDATES,...UPDATES].map((u,i)=>(
            <span key={i} style={{fontFamily:"'Open Sans',sans-serif",fontSize:13,fontWeight:600,color:"#fff",whiteSpace:"nowrap",padding:"0 36px",display:"flex",alignItems:"center",gap:8}}>
              <span>{u.icon}</span>{u.text}<span style={{color:"rgba(255,255,255,0.4)",marginLeft:20}}>•</span>
            </span>
          ))}
        </div>
      </div>

      {/* ─── IMAGE STRIP ─── */}
      <section style={{overflow:"hidden"}}>
        <div style={{display:"flex"}}>
          {[
            {url:"https://images.unsplash.com/photo-1627556704302-624286467c65?w=600&q=80",cap:"Engineering Graduates"},
            {url:"https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=600&q=80",cap:"Campus Celebrations"},
            {url:"https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80",cap:"Convocation Day"},
            {url:"https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=600&q=80",cap:"Career Placements"},
          ].map((item,i)=>(
            <div key={i} style={{flex:1,position:"relative",overflow:"hidden",height:200}}>
              <img src={item.url} alt={item.cap} style={{width:"100%",height:"100%",objectFit:"cover",transition:"transform 0.6s ease"}}
                onMouseEnter={e=>e.currentTarget.style.transform="scale(1.08)"}
                onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}/>
              <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(232,101,10,0.65) 0%,transparent 55%)"}}/>
              <div style={{position:"absolute",bottom:14,left:14,fontFamily:"'Open Sans',sans-serif",fontSize:11,fontWeight:700,color:"#fff",letterSpacing:2,textTransform:"uppercase"}}>{item.cap}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section style={{padding:"90px 32px",background:"#fff"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div className="about-grid" style={{display:"flex",gap:70,alignItems:"center"}}>
            <div style={{flex:"0 0 44%",position:"relative"}}>
              <div style={{borderRadius:18,overflow:"hidden",boxShadow:"0 30px 60px rgba(232,101,10,0.12)"}}>
                <img src="https://media.istockphoto.com/id/1461630476/photo/group-of-students-filling-admission-application-form-or-preparing-for-exams-on-college-campus.jpg?s=612x612&w=0&k=20&c=qfInNvlYZUkUkUWQeIctp4q48DZHm2ElAhZt6dCyaiA=" alt="Graduate Students" style={{width:"100%",height:380,objectFit:"cover",display:"block"}}/>
                <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(232,101,10,0.6) 0%,transparent 55%)"}}/>
                <div style={{position:"absolute",bottom:24,left:24,display:"flex",gap:12}}>
                  {[{n:"2015",l:"Founded"},{n:"10K+",l:"Graduates"}].map(b=>(
                    <div key={b.l} style={{background:"rgba(255,255,255,0.95)",borderRadius:10,padding:"10px 18px",backdropFilter:"blur(8px)",border:"1px solid rgba(232,101,10,0.18)"}}>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:ORANGE}}>{b.n}</div>
                      <div style={{fontFamily:"'Open Sans',sans-serif",fontSize:11,color:"#888"}}>{b.l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{position:"absolute",top:-18,right:-18,width:72,height:72,borderRadius:"50%",border:"2.5px dashed rgba(232,101,10,0.3)",animation:"rotateDash 18s linear infinite"}}/>
            </div>
            <div style={{flex:1}}>
              <span className="section-label">Our Mission</span>
              <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:42,fontWeight:700,color:"#1a1a1a",lineHeight:1.15,marginBottom:20}}>
                Shaping Graduate Careers,<br/><span style={{color:ORANGE,fontStyle:"italic"}}>Building Futures</span>
              </h2>
              <p style={{fontFamily:"'Open Sans',sans-serif",color:"#555",lineHeight:1.85,fontSize:15.5,marginBottom:16}}>
                Operation Yuva Sankalp was built from a single belief — every Indian graduate deserves the right career guidance, regardless of their stream, college, or city.
              </p>
              <p style={{fontFamily:"'Open Sans',sans-serif",color:"#555",lineHeight:1.85,fontSize:15.5,marginBottom:28}}>
                Under the visionary leadership of <strong style={{color:"#1a1a1a"}}>CEO Saran Sir</strong>, we've built India's most comprehensive graduate career ecosystem — connecting fresh graduates with the right tools, mentors, and opportunities.
              </p>
              <div style={{background:"linear-gradient(135deg,#fff8f5,#fff3ee)",border:"1px solid rgba(232,101,10,0.15)",borderRadius:14,padding:"18px 22px",display:"flex",alignItems:"center",gap:16}}>
                <div style={{width:52,height:52,borderRadius:"50%",background:`linear-gradient(135deg,${ORANGE},${DARK_ORANGE})`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontFamily:"'Open Sans',sans-serif",fontWeight:700,fontSize:20,flexShrink:0}}>S</div>
                <div>
                  <div style={{fontFamily:"'Open Sans',sans-serif",fontWeight:700,color:"#1a1a1a",fontSize:15}}>Saran Sir</div>
                  <div style={{fontFamily:"'Open Sans',sans-serif",color:ORANGE,fontSize:12,fontWeight:700,marginBottom:4}}>Founder & CEO</div>
                  <div style={{fontFamily:"'Playfair Display',serif",color:"#999",fontSize:13,fontStyle:"italic"}}>"Every graduate deserves a champion in their corner."</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section style={{padding:"90px 32px",background:"#fff8f5"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:56}}>
            <span className="section-label">For Graduates Only</span>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:44,fontWeight:700,color:"#1a1a1a",marginBottom:12}}>Our Services</h2>
            <p style={{fontFamily:"'Open Sans',sans-serif",color:"#888",fontSize:16,maxWidth:500,margin:"0 auto"}}>Everything a graduate needs to build a winning career — all in one place.</p>
          </div>
          <div className="services-grid" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:22}}>
            {SERVICES.map(svc=>(
              <div key={svc.title} className="svc-card" style={{background:"#fff",borderRadius:16,padding:"28px 22px",border:"1px solid #f0e8e4",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${ORANGE},transparent)`}}/>
                <div style={{width:50,height:50,borderRadius:12,background:"rgba(232,101,10,0.08)",border:"1px solid rgba(232,101,10,0.12)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,marginBottom:14}}>{svc.icon}</div>
                <h3 style={{fontFamily:"'Open Sans',sans-serif",fontWeight:700,color:"#1a1a1a",fontSize:15,marginBottom:8}}>{svc.title}</h3>
                <p style={{fontFamily:"'Open Sans',sans-serif",color:"#888",fontSize:13,lineHeight:1.7}}>{svc.desc}</p>
                <div style={{marginTop:14,fontFamily:"'Open Sans',sans-serif",fontWeight:700,fontSize:12,color:ORANGE,cursor:"pointer"}}>Learn more →</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PHOTO COLLAGE ─── */}
      <section style={{padding:"80px 32px",background:"#fff"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:48}}>
            <span className="section-label">Graduate Community</span>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:40,fontWeight:700,color:"#1a1a1a"}}>Thousands of Graduates,<br/><span style={{color:ORANGE,fontStyle:"italic"}}>One Community</span></h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
            <div style={{borderRadius:18,overflow:"hidden",boxShadow:"0 14px 36px rgba(232,101,10,0.1)"}}>
              <img src="https://images.unsplash.com/photo-1627556704302-624286467c65?w=700&q=80" alt="Graduates" style={{width:"100%",height:285,objectFit:"cover",display:"block"}}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              {[
                {url:"https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=400&q=80",cap:"Convocation"},
                {url:"https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&q=80",cap:"Placements"},
                {url:"https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=400&q=80",cap:"Mentoring"},
                {url:"https://images.unsplash.com/photo-1529390079861-591de354faf5?w=400&q=80",cap:"Counseling"},
              ].map(({url,cap})=>(
                <div key={cap} style={{borderRadius:12,overflow:"hidden",position:"relative",boxShadow:"0 6px 18px rgba(232,101,10,0.08)"}}>
                  <img src={url} alt={cap} style={{width:"100%",height:132,objectFit:"cover",display:"block"}}/>
                  <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(232,101,10,0.55) 0%,transparent 50%)"}}/>
                  <div style={{position:"absolute",bottom:10,left:12,fontFamily:"'Open Sans',sans-serif",fontSize:11,fontWeight:700,color:"#fff",letterSpacing:1.5,textTransform:"uppercase"}}>{cap}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section style={{padding:"90px 32px",background:"#fff8f5"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:56}}>
            <span className="section-label">Graduate Success Stories</span>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:42,fontWeight:700,color:"#1a1a1a",marginBottom:10}}>What Graduates Say</h2>
            <p style={{fontFamily:"'Open Sans',sans-serif",color:"#888",fontSize:16}}>Real journeys from graduates we've helped transform.</p>
          </div>
          <div style={{display:"flex",gap:18,justifyContent:"center",overflow:"hidden"}}>
            {TESTIMONIALS.map((t,i)=>{
              const active=i===activeTestimonial;
              return (
                <div key={t.name} style={{flex:"0 0 232px",background:active?`linear-gradient(135deg,${ORANGE},${DARK_ORANGE})`:"#fff",borderRadius:18,padding:"28px 22px",border:active?"none":"1px solid #f0e8e4",transform:active?"scale(1.06)":"scale(0.93)",opacity:active?1:0.5,transition:"all 0.55s cubic-bezier(0.34,1,0.64,1)",boxShadow:active?"0 24px 50px rgba(232,101,10,0.28)":"none"}}>
                  <div style={{width:54,height:54,borderRadius:"50%",background:active?"rgba(255,255,255,0.2)":`linear-gradient(135deg,${ORANGE},${DARK_ORANGE})`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:18,color:"#fff",margin:"0 auto 18px",border:active?"2px solid rgba(255,255,255,0.3)":"none"}}>{t.initials}</div>
                  <p style={{fontFamily:"'Open Sans',sans-serif",fontSize:13,lineHeight:1.8,color:active?"rgba(255,255,255,0.88)":"#666",textAlign:"center",marginBottom:18,fontStyle:"italic"}}>"{t.quote}"</p>
                  <div style={{textAlign:"center"}}>
                    <div style={{fontFamily:"'Open Sans',sans-serif",fontWeight:700,fontSize:14,color:active?"#fff":"#1a1a1a"}}>{t.name}</div>
                    <div style={{fontFamily:"'Open Sans',sans-serif",fontSize:12,color:active?"rgba(255,255,255,0.55)":"#aaa",marginTop:3}}>{t.role}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{display:"flex",justifyContent:"center",gap:8,marginTop:30}}>
            {TESTIMONIALS.map((_,i)=>(
              <button key={i} onClick={()=>setActiveTestimonial(i)} style={{width:i===activeTestimonial?28:9,height:9,borderRadius:5,border:"none",background:i===activeTestimonial?ORANGE:"rgba(232,101,10,0.18)",cursor:"pointer",transition:"all 0.35s"}}/>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{padding:"80px 32px",background:`linear-gradient(135deg,${ORANGE} 0%,${DARK_ORANGE} 100%)`,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(rgba(255,255,255,0.08) 1px,transparent 1px)",backgroundSize:"28px 28px"}}/>
        <div style={{position:"absolute",top:-60,right:-60,width:300,height:300,borderRadius:"50%",background:"rgba(255,255,255,0.06)"}}/>
        <div style={{maxWidth:720,margin:"0 auto",textAlign:"center",position:"relative",zIndex:1}}>
          <span style={{fontFamily:"'Open Sans',sans-serif",fontSize:10.5,fontWeight:700,letterSpacing:4,textTransform:"uppercase",color:"rgba(255,255,255,0.7)",display:"block",marginBottom:14}}>Exclusively for Graduates</span>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:44,fontWeight:700,color:"#fff",marginBottom:16,lineHeight:1.2}}>Your Graduate Career<br/><span style={{fontStyle:"italic"}}>Starts Right Here</span></h2>
          <p style={{fontFamily:"'Open Sans',sans-serif",color:"rgba(255,255,255,0.75)",fontSize:16.5,lineHeight:1.75,marginBottom:38}}>Join 10,000+ Indian graduates who found clarity, direction, and success through Operation Yuva Sankalp's graduate-first platform.</p>
          <div style={{display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap"}}>
            <button className="btn-white" onClick={()=>setAuthModal("register")} style={{padding:"16px 44px",fontSize:15}}>Register Free →</button>
            <button style={{background:"transparent",color:"#fff",border:"2px solid rgba(255,255,255,0.5)",padding:"15px 38px",borderRadius:7,fontFamily:"'Open Sans',sans-serif",fontWeight:700,fontSize:15,cursor:"pointer"}} onClick={()=>setAuthModal("login")}>Log In</button>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{background:"#111",padding:"60px 32px 28px"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div className="footer-grid" style={{display:"grid",gridTemplateColumns:"2fr 1.5fr 1.5fr",gap:60,marginBottom:48}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:18}}>
                <div style={{width:38,height:38,background:`linear-gradient(135deg,${ORANGE},${DARK_ORANGE})`,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>🎓</div>
                <div>
                  <div style={{fontFamily:"'Open Sans',sans-serif",fontWeight:700,fontSize:12,color:"#fff",letterSpacing:0.5}}>Operation Yuva Sankalp</div>
                  <div style={{fontFamily:"'Open Sans',sans-serif",fontSize:10,color:"rgba(202, 100, 28, 0.75)",letterSpacing:1}}>Graduate Career Platform</div>
                </div>
              </div>
              <p style={{fontFamily:"'Open Sans',sans-serif",color:"rgba(255,255,255,0.38)",fontSize:13.5,lineHeight:1.85,maxWidth:280,marginBottom:10}}>India's premier career platform built exclusively for graduates — from convocation to career.</p>
              <p style={{fontFamily:"'Open Sans',sans-serif",color:"rgba(232,101,10,0.5)",fontSize:12,fontStyle:"italic",marginBottom:24}}>UG • PG • All Streams • All Colleges</p>
              <div style={{display:"flex",gap:10}}>
                {["f","X","in","YT"].map(s=>(
                  <div key={s} style={{width:34,height:34,borderRadius:8,border:"1px solid rgba(255,255,255,0.1)",display:"flex",alignItems:"center",justifyContent:"center",color:"rgba(255,255,255,0.38)",fontFamily:"'Open Sans',sans-serif",fontWeight:700,fontSize:12,cursor:"pointer",transition:"all 0.25s"}}
                    onMouseEnter={e=>{e.currentTarget.style.background=ORANGE;e.currentTarget.style.borderColor=ORANGE;e.currentTarget.style.color="#fff";}}
                    onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.borderColor="rgba(255,255,255,0.1)";e.currentTarget.style.color="rgba(255,255,255,0.38)";}}>{s}</div>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{fontFamily:"'Open Sans',sans-serif",fontWeight:700,color:"#fff",fontSize:12,marginBottom:18,letterSpacing:2,textTransform:"uppercase"}}>Quick Links</h4>
              {["About OYS","Graduate Programs","Career Tools","Career Blogs","Resource Library","Contact","Register"].map(l=>(
                <a key={l} href="#" style={{fontFamily:"'Open Sans',sans-serif",color:"rgba(255,255,255,0.33)",fontSize:13.5,textDecoration:"none",display:"block",marginBottom:10,transition:"color 0.25s"}}
                  onMouseEnter={e=>e.currentTarget.style.color=ORANGE}
                  onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,0.33)"}>{l}</a>
              ))}
            </div>
            <div>
              <h4 style={{fontFamily:"'Open Sans',sans-serif",fontWeight:700,color:"#fff",fontSize:12,marginBottom:18,letterSpacing:2,textTransform:"uppercase"}}>Contact</h4>
              {[["📱","+000 000 000"],["✉️","info@icpmonline.in"],["🕐","10 am — 7 pm"]].map(([icon,txt])=>(
                <div key={txt} style={{display:"flex",gap:10,marginBottom:12,alignItems:"center"}}>
                  <span style={{fontSize:13}}>{icon}</span>
                  <span style={{fontFamily:"'Open Sans',sans-serif",color:"rgba(255,255,255,0.33)",fontSize:13.5}}>{txt}</span>
                </div>
              ))}
              <h4 style={{fontFamily:"'Open Sans',sans-serif",fontWeight:700,color:"#fff",fontSize:12,marginTop:26,marginBottom:14,letterSpacing:2,textTransform:"uppercase"}}>Newsletter</h4>
              <div style={{display:"flex",gap:8}}>
                <input placeholder="Your email" style={{flex:1,padding:"10px 12px",background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,color:"#fff",fontFamily:"'Open Sans',sans-serif",fontSize:13,outline:"none"}}/>
                <button className="btn-orange" style={{padding:"10px 16px",fontSize:13,borderRadius:8}}>Go</button>
              </div>
            </div>
          </div>
          <div style={{borderTop:"1px solid rgba(255,255,255,0.07)",paddingTop:22,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
            <div style={{display:"flex",gap:22}}>
              {["Terms & Conditions","Privacy Policy"].map(l=>(
                <a key={l} href="#" style={{fontFamily:"'Open Sans',sans-serif",color:"rgba(255,255,255,0.2)",fontSize:12,textDecoration:"none"}}>{l}</a>
              ))}
            </div>
            <div style={{fontFamily:"'Open Sans',sans-serif",color:"rgba(255,255,255,0.18)",fontSize:12}}>
              © 2024 Operation Yuva Sankalp — For Graduates. Powered by ICPM
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}