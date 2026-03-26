import { useState } from "react";
import Navbar from "./components/Navbar";
import AiAgent from "./components/AiAgent";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const schoolName = "গাজিপুর বিদ্যাপীঠ"; // এখানে নাম পরিবর্তন করুন

  return (
    <div className="app">
      <Navbar schoolName={schoolName} setPage={setPage} />

      <main className="content">
        {page === "home" && (
          <div className="page fade-in">
            {/* ১. হিরো সেকশন */}
            <header className="hero">
              <h1>সুশিক্ষায় গড়ি আগামীর ভবিষ্যৎ</h1>
              <p>আপনার সন্তানের উজ্জ্বল ভবিষ্যতের জন্য আজই যোগাযোগ করুন।</p>
              <button
                className="btn-primary"
                onClick={() => setPage("admission")}
              >
                ভর্তি ফরম পূরণ করুন
              </button>
            </header>

            {/* ২. নতুন যুক্ত করা: প্রিন্সিপালের বাণী */}
            <section className="principal-msg p-50">
              <div className="flex-container shadow-sm">
                <div className="msg-text">
                  <h2 className="section-title">অধ্যক্ষের বাণী</h2>
                  <p>
                    "আমাদের লক্ষ্য শুধু জিপিএ-৫ নয়, বরং একজন সুনাগরিক গড়ে তোলা।
                    আমরা আধুনিক প্রযুক্তি ও নৈতিক শিক্ষার সমন্বয়ে শিক্ষার্থীদের
                    গড়ে তুলি।"
                  </p>
                  <strong>— প্রফেসর ড. আব্দুল করিম</strong>
                </div>
              </div>
            </section>

            {/* ৩. নতুন যুক্ত করা: আমাদের বৈশিষ্ট্য (Services) */}
            <section className="features bg-white p-50">
              <h2 className="section-title">কেন আমাদের বেছে নেবেন?</h2>
              <div className="feature-grid">
                <div className="f-card">
                  <h3>💻 মাল্টিমিডিয়া ক্লাস</h3>
                  <p>আধুনিক প্রজেক্টর ও ল্যাবের মাধ্যমে পাঠদান।</p>
                </div>
                <div className="f-card">
                  <h3>🏀 বিশাল খেলার মাঠ</h3>
                  <p>শারীরিক ও মানসিক বিকাশের জন্য খেলাধুলা।</p>
                </div>
                <div className="f-card">
                  <h3>📚 সমৃদ্ধ লাইব্রেরি</h3>
                  <p>হাজারো বইয়ের সংগ্রহ নিয়ে আমাদের পাঠাগার।</p>
                </div>
                <div className="f-card">
                  <h3>🚐 নিজস্ব পরিবহন</h3>
                  <p>শিক্ষার্থীদের জন্য নিরাপদ যাতায়াত ব্যবস্থা।</p>
                </div>
              </div>
            </section>

            {/* ৪. পরিসংখ্যান */}
            <div className="stats-container">
              <div className="stat-box">
                <h2>৫০০০+</h2>
                <p>শিক্ষার্থী</p>
              </div>
              <div className="stat-box">
                <h2>১০০+</h2>
                <p>দক্ষ শিক্ষক</p>
              </div>
              <div className="stat-box">
                <h2>এ+ ৯৮%</h2>
                <p>সাফল্যের হার</p>
              </div>
            </div>

            {/* ৬. ফটো গ্যালারি (নতুন) */}
            <section className="gallery-section p-50">
              <h2 className="section-title">ক্যাম্পাস গ্যালারি</h2>
              <div className="gallery-grid">
                <div className="g-img">
                  <img
                    src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=500"
                    alt="School"
                  />
                </div>
                <div className="g-img">
                  <img
                    src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=500"
                    alt="Lab"
                  />
                </div>
                <div className="g-img">
                  <img
                    src="https://images.unsplash.com/photo-1581726707445-75cbe4efc586?q=80&w=876&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Library"
                  />
                </div>
                <div className="g-img">
                  <img
                    src="https://images.unsplash.com/photo-1511629091441-ee46146481b6?w=500"
                    alt="Class"
                  />
                </div>
                <div className="g-img">
                  <img
                    src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=873&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Class"
                  />
                </div>
                <div className="g-img">
                  <img
                    src="https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Class"
                  />
                </div>
              </div>
            </section>

            {/* ৭. নোটিশ বোর্ড (নতুন) */}
            <section className="notice-section p-50 bg-white">
              <div className="notice-container shadow-lg">
                <div className="notice-header">📢 লেটেস্ট নোটিশ</div>
                <div className="notice-list">
                  <marquee direction="up" scrollamount="3" height="150px">
                    <p>• ২০২৬ সালের ভর্তি পরীক্ষার তারিখ ঘোষণা করা হয়েছে।</p>
                    <p>• আগামী ১০ই এপ্রিল থেকে অর্ধবার্ষিক পরীক্ষা শুরু হবে।</p>
                    <p>• স্কুল ড্রেস সংক্রান্ত জরুরি নির্দেশনা ডাউনলোড করুন।</p>
                    <p>
                      • আগামী সপ্তাহে স্কুলে বিশেষ অতিথি হিসেবে থাকবেন মন্ত্রী।
                    </p>
                  </marquee>
                </div>
              </div>
            </section>
          </div>
        )}

        {page === "about" && (
          <div className="page fade-in p-50">
            <h2 className="section-title">আমাদের সম্পর্কে বিস্তারিত</h2>
            <div className="about-details">
              {/* ছবির লাইনটি এখানে আপডেট করুন */}
              <img
                src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?w=1200"
                className="about-img shadow-lg"
                alt="About School"
              />

              <div className="history mt-30">
                <h3>আমাদের ইতিহাস</h3>
                <p>
                  ১৯৯০ সালে প্রতিষ্ঠিত এই প্রতিষ্ঠানটি দীর্ঘ ৩৪ বছর ধরে
                  গাজিপুরের অন্যতম শ্রেষ্ঠ বিদ্যাপীঠ হিসেবে পরিচিত। আমরা শুরু
                  করেছিলাম মাত্র ১০০ জন শিক্ষার্থী নিয়ে, আজ আমাদের পরিবার ৫০০০
                  জনেরও বেশি।
                </p>
              </div>

              <div className="mission-vision mt-30 grid-2">
                <div className="m-box">
                  <h4>আমাদের লক্ষ্য (Mission)</h4>
                  <p>বিজ্ঞানসম্মত ও সৃজনশীল পদ্ধতিতে পাঠদান নিশ্চিত করা।</p>
                </div>
                <div className="v-box">
                  <h4>আমাদের স্বপ্ন (Vision)</h4>
                  <p>
                    একটি নিরক্ষরতা মুক্ত ও দক্ষ মানবসম্পদ সম্পন্ন সমাজ গড়ে তোলা।
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
        {page === "teachers" && (
          <div className="page fade-in p-50">
            <h2 className="section-title">আমাদের শিক্ষক মন্ডলী</h2>
            <p className="text-center mb-30">
              গাজীপুর বিদ্যাপীঠের অভিজ্ঞ ও দক্ষ শিক্ষকবৃন্দ, যারা শিক্ষার্থীদের
              উজ্জ্বল ভবিষ্যৎ গড়ায় নিয়োজিত।
            </p>

            <div className="teacher-page-grid">
              {/* ১. অধ্যক্ষ */}
              <div className="teacher-card shadow-sm">
                <div className="t-img-box">
                  <img
                    src="https://images.unsplash.com/photo-1544168190-79c17527004f?w=400"
                    alt="Principal"
                  />
                </div>
                <h4>ড. আব্দুল করিম</h4>
                <span className="designation">অধ্যক্ষ</span>
                <p className="qualification">এম.এ, পিএইচডি (ঢাবি)</p>
              </div>

              {/* ২. সহকারী প্রধান শিক্ষক */}
              <div className="teacher-card shadow-sm">
                <div className="t-img-box">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400"
                    alt="Teacher"
                  />
                </div>
                <h4>মোছাঃ রিনা আক্তার</h4>
                <span className="designation">সহকারী প্রধান শিক্ষক</span>
                <p className="qualification">এম.এসসি (গণিত)</p>
              </div>
              <div className="teacher-card shadow-sm">
                <div className="t-img-box">
                  <img
                    src="https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Teacher"
                  />
                </div>
                <h4>মোছাঃ মিনা আক্তার</h4>
                <span className="designation">সহকারী প্রধান শিক্ষক</span>
                <p className="qualification">এম.এসসি (গণিত)</p>
              </div>
              {/* ৩. ইংরেজি শিক্ষক */}
              <div className="teacher-card shadow-sm">
                <div className="t-img-box">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
                    alt="Teacher"
                  />
                </div>
                <h4>মো: হাসান মাহমুদ</h4>
                <span className="designation">সিনিয়র শিক্ষক (ইংরেজি)</span>
                <p className="qualification">এম.এ (ইংরেজি)</p>
              </div>

              {/* ৪. বিজ্ঞান শিক্ষক */}
              <div className="teacher-card shadow-sm">
                <div className="t-img-box">
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400"
                    alt="Teacher"
                  />
                </div>
                <h4>নাসরিন সুলতানা</h4>
                <span className="designation">সহকারী শিক্ষক (বিজ্ঞান)</span>
                <p className="qualification">বি.এসসি (পদার্থবিজ্ঞান)</p>
              </div>

              {/* ৫. বাংলা শিক্ষক */}
              <div className="teacher-card shadow-sm">
                <div className="t-img-box">
                  <img
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"
                    alt="Teacher"
                  />
                </div>
                <h4>মো: আব্দুর রহমান</h4>
                <span className="designation">সহকারী শিক্ষক (বাংলা)</span>
                <p className="qualification">এম.এ (বাংলা)</p>
              </div>

              {/* ৬. আইসিটি শিক্ষক */}
              <div className="teacher-card shadow-sm">
                <div className="t-img-box">
                  <img
                    src="https://images.unsplash.com/photo-1590650213165-c1fef80648c4?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Teacher"
                  />
                </div>
                <h4>শামীমা নাসরিন</h4>
                <span className="designation">আইসিটি ইন্সট্রাক্টর</span>
                <p className="qualification">বি.এসসি (সিএসই)</p>
              </div>
              <div className="teacher-card shadow-sm">
                <div className="t-img-box">
                  <img
                    src="https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Teacher"
                  />
                </div>
                <h4>মীম নাসরিন</h4>
                <span className="designation">আইসিটি ইন্সট্রাক্টর</span>
                <p className="qualification">বি.এসসি (সিএসই)</p>
              </div>

              {/* ৭. সমাজবিজ্ঞান শিক্ষক */}
              <div className="teacher-card shadow-sm">
                <div className="t-img-box">
                  <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400"
                    alt="Teacher"
                  />
                </div>
                <h4>মো: রফিকুল ইসলাম</h4>
                <span className="designation">সহকারী শিক্ষক (সমাজবিজ্ঞান)</span>
                <p className="qualification">এম.এস.এস</p>
              </div>
            </div>
          </div>
        )}

        <AiAgent />

        <footer className="footer-section">
          <div className="footer-container">
            {/* ২. প্রয়োজনীয় লিঙ্ক (নতুন স্টাইল) */}
            <div className="footer-box links">
              <h4>প্রয়োজনীয় লিঙ্ক</h4>
              <ul>
                <li>
                  <span className="material-icons">chevron_right</span>{" "}
                  <span onClick={() => setPage("home")}>হোম পেজ</span>
                </li>
                <li>
                  <span className="material-icons">chevron_right</span>{" "}
                  <span onClick={() => setPage("about")}>আমাদের লক্ষ্য</span>
                </li>
                <li>
                  <span className="material-icons">chevron_right</span>{" "}
                  <span onClick={() => setPage("admission")}>
                    ভর্তি নির্দেশিকা
                  </span>
                </li>
                <li>
                  <span className="material-icons">chevron_right</span> পরীক্ষার
                  ফলাফল
                </li>
              </ul>
            </div>

            {/* ৩. সরাসরি যোগাযোগ (আসল আইকনসহ) */}
            <div className="footer-box contact">
              <h4>সরাসরি যোগাযোগ</h4>
              <div className="contact-item">
                <span className="material-icons icon-call">call</span>
                <a href="tel:+880197907376">+8801927907376</a>
              </div>
              <div className="contact-item">
                <span className="material-icons icon-wa-green">chat</span>
                <a
                  href="https://wa.me/8801894007153"
                  target="_blank"
                  rel="noreferrer"
                >
                  হোয়াটসঅ্যাপ: +8801894007153
                </a>
              </div>
              <div className="contact-item">
                <span className="material-icons icon-mail">mail</span>
                <a href="mailto:info@schoolname.edu">info@schoolname.edu</a>
              </div>
            </div>

            {/* ৪. গুগল ম্যাপ (লাইভ ম্যাপ) */}
            <div className="footer-box map">
              <h4>অবস্থান (Map)</h4>
              <div className="map-container shadow-sm">
                <iframe
                  title="School Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116638.7749984677!2d90.31681186238049!3d23.99712886839289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755dafdd8aa72a1%3A0xe3a23793cb030fdb!2sGazipur!5e0!3m2!1sen!2sbd!4v1774512406199!5m2!1sen!2sbd"
                  width="100%"
                  height="150"
                  style={{ border: 0, borderRadius: "10px" }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              © ২০২৬ {schoolName} | Developed by <strong>@ElavateLocal</strong>
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
