import React, { useEffect, useState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import "./Dashboard.css";
// 🔥 Platforms with images + plans
const platforms = [
  {
    name: "Netflix",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    plans: [
      { type: "Mobile", price: 149 },
      { type: "Basic", price: 199 },
      { type: "Standard", price: 499 },
      { type: "Premium", price: 649 }
    ]
  },
  {
    name: "Amazon Prime Video",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png",
    plans: [
      { type: "Monthly", price: 299 },
      { type: "Yearly", price: 1499 }
    ]
  },
  {
    name: "Disney+ Hotstar",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Disney%2B_Hotstar_logo.svg",
    plans: [
      { type: "Mobile", price: 499 },
      { type: "Super", price: 899 },
      { type: "Premium", price: 1499 }
    ]
  },
  {
    name: "Spotify",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
    plans: [
      { type: "Free", price: 0 },
      { type: "Individual", price: 119 },
      { type: "Family", price: 179 }
    ]
  },
  {
    name: "YouTube Premium",
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Premium_logo.svg",
    plans: [
      { type: "Individual", price: 129 },
      { type: "Family", price: 189 },
      { type: "Student", price: 79 }
    ]
  },
  {
    name: "Apple Music",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Apple_Music_icon.svg",
    plans: [
      { type: "Individual", price: 99 },
      { type: "Family", price: 149 }
    ]
  },
  {
    name: "JioCinema",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1b/JioCinema_logo.svg",
    plans: [
      { type: "Free", price: 0 },
      { type: "Premium", price: 999 }
    ]
  },
  {
    name: "ZEE5",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3e/ZEE5_logo.svg",
    plans: [
      { type: "Monthly", price: 199 },
      { type: "Yearly", price: 999 }
    ]
  },
  {
    name: "SonyLIV",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/36/SonyLIV_logo.svg",
    plans: [
      { type: "Monthly", price: 299 },
      { type: "Yearly", price: 999 }
    ]
  },
  {
    name: "Aha",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Aha_OTT_Logo.svg",
    plans: [
      { type: "Monthly", price: 199 },
      { type: "Yearly", price: 699 }
    ]
  },
  {
    name: "Sun NXT",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Sun_NXT_logo.svg",
    plans: [
      { type: "Monthly", price: 50 },
      { type: "Yearly", price: 480 }
    ]
  },
  {
    name: "Voot",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1c/Voot_logo.svg",
    plans: [
      { type: "Monthly", price: 99 },
      { type: "Yearly", price: 499 }
    ]
  },
  {
    name: "MX Player",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/05/MX_Player_Logo.png",
    plans: [
      { type: "Free", price: 0 },
      { type: "Premium", price: 299 }
    ]
  },
  {
    name: "HBO Max",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/17/HBO_Max_Logo.svg",
    plans: [
      { type: "Monthly", price: 799 },
      { type: "Yearly", price: 6999 }
    ]
  },
  {
    name: "Crunchyroll",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Crunchyroll_Logo.svg",
    plans: [
      { type: "Fan", price: 79 },
      { type: "Mega Fan", price: 99 }
    ]
  },
  {
    name: "Discovery+",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Discovery_Plus_logo.svg",
    plans: [
      { type: "Monthly", price: 199 },
      { type: "Yearly", price: 999 }
    ]
  },
  {
    name: "Canva",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Canva_icon_2021.svg",
    plans: [
      { type: "Free", price: 0 },
      { type: "Pro", price: 499 }
    ]
  },
  {
    name: "Microsoft 365",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    plans: [
      { type: "Personal", price: 4899 },
      { type: "Family", price: 6199 }
    ]
  },
  {
    name: "Google One",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Google_One_logo.svg",
    plans: [
      { type: "Basic", price: 130 },
      { type: "Standard", price: 210 }
    ]
  },
  {
    name: "Adobe Creative Cloud",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/70/Adobe_Creative_Cloud_logo.svg",
    plans: [
      { type: "Single App", price: 1675 },
      { type: "All Apps", price: 4230 }
    ]
  },
  {
    name: "Hulu",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Hulu_Logo.svg",
    plans: [
      { type: "Basic (Ads)", price: 79 },
      { type: "Premium", price: 149 }
    ]
  },
  {
    name: "Paramount+",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Paramount_Plus.svg",
    plans: [
      { type: "Essential", price: 59 },
      { type: "Premium", price: 119 }
    ]
  },
  {
    name: "Peacock",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Peacock_%28streaming_service%29_logo.svg",
    plans: [
      { type: "Premium", price: 59 },
      { type: "Premium Plus", price: 119 }
    ]
  },
  {
    name: "Apple TV+",
    image: "https://upload.wikimedia.org/wikipedia/commons/2/28/Apple_TV_Plus_Logo.svg",
    plans: [
      { type: "Monthly", price: 99 },
      { type: "Yearly", price: 990 }
    ]
  },
  {
    name: "PlayStation Plus",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/00/PlayStation_logo.svg",
    plans: [
      { type: "Essential", price: 499 },
      { type: "Extra", price: 749 },
      { type: "Premium", price: 849 }
    ]
  },
  {
    name: "Xbox Game Pass",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Xbox_Game_Pass_Logo.svg",
    plans: [
      { type: "PC/Console", price: 349 },
      { type: "Ultimate", price: 549 }
    ]
  },
  {
    name: "Duolingo",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Duolingo_logo.svg",
    plans: [
      { type: "Super", price: 149 },
      { type: "Max", price: 299 }
    ]
  },
  {
    name: "ChatGPT Plus",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
    plans: [
      { type: "Plus", price: 1950 }
    ]
  },
  {
    name: "GitHub Copilot",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg",
    plans: [
      { type: "Individual", price: 830 },
      { type: "Business", price: 1600 }
    ]
  },
  {
    name: "Notion",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png",
    plans: [
      { type: "Plus", price: 650 },
      { type: "Business", price: 1250 }
    ]
  }
];

function Dashboard() {
  const [subs, setSubs] = useState([]);
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [date, setDate] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user?.name || "");
  const [editEmail, setEditEmail] = useState(user?.email || "");
  const [editProfilePhoto, setEditProfilePhoto] = useState(user?.profilePhoto || "");

  const fetchSubs = async () => {
    if (!user || !user.id) return;
    try {
      const res = await axios.get(`http://localhost:5000/api/subscriptions?userId=${user.id}`);
      setSubs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSubs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 🔥 Total
  const totalAmount = subs.reduce((sum, s) => sum + Number(s.price), 0);

  // 🔥 Days left
  const getDaysLeft = (date) => {
    if (!date) return "No date";

    const today = new Date();
    const renewal = new Date(date);

    if (isNaN(renewal)) return "Invalid Date";

    const diff = Math.ceil((renewal - today) / (1000 * 60 * 60 * 24));

    if (diff < 0) return "Expired";
    if (diff === 0) return "Today";

    return diff + " days left";
  };

  const urlMap = {
    "Netflix": "https://www.netflix.com",
    "Spotify": "https://www.spotify.com",
    "Amazon Prime Video": "https://www.primevideo.com",
    "Disney+ Hotstar": "https://www.hotstar.com",
    "Apple Music": "https://music.apple.com",
    "HBO Max": "https://www.hbomax.com",
    "YouTube Premium": "https://www.youtube.com/premium",
    "Microsoft Game Pass": "https://gamepass.com",
    "JioCinema": "https://www.jiocinema.com",
    "ZEE5": "https://www.zee5.com",
    "SonyLIV": "https://www.sonyliv.com",
    "Aha": "https://www.aha.video",
    "Sun NXT": "https://www.sunnxt.com",
    "Voot": "https://www.voot.com",
    "MX Player": "https://www.mxplayer.in",
    "Crunchyroll": "https://www.crunchyroll.com",
    "Discovery+": "https://www.discoveryplus.in",
    "Canva": "https://www.canva.com",
    "Microsoft 365": "https://www.microsoft.com/en-in/microsoft-365",
    "Google One": "https://one.google.com",
    "Adobe Creative Cloud": "https://www.adobe.com/in/creativecloud.html",
    "Hulu": "https://www.hulu.com",
    "Paramount+": "https://www.paramountplus.com",
    "Peacock": "https://www.peacocktv.com",
    "Apple TV+": "https://tv.apple.com",
    "PlayStation Plus": "https://www.playstation.com/plus",
    "Xbox Game Pass": "https://www.xbox.com/xbox-game-pass",
    "Duolingo": "https://www.duolingo.com",
    "ChatGPT Plus": "https://chat.openai.com",
    "GitHub Copilot": "https://github.com/features/copilot",
    "Notion": "https://www.notion.so"
  };

  // 🔥 Initial Click
  const handleAddClick = () => {
    if (!selectedPlatform || !selectedPlan || !date || !paymentMethod) {
      alert("Select all fields");
      return;
    }
    setShowPaymentModal(true);
  };

  const processPayment = async () => {
    setIsProcessing(true);
    setTimeout(async () => {
      setIsProcessing(false);
      setShowPaymentModal(false);
      
      try {
        await axios.post("http://localhost:5000/api/subscriptions", {
          userId: user.id,
          name: selectedPlatform.name,
          planType: selectedPlan.type,
          price: selectedPlan.price,
          renewalDate: date,
          image: selectedPlatform.image,
          url: urlMap[selectedPlatform.name],
          paymentMethod
        });
        
        setSelectedPlatform(null);
        setSelectedPlan(null);
        setDate("");
        setPaymentMethod("");
        fetchSubs();
      } catch (error) {
        alert("Failed to add subscription");
      }
    }, 1500);
  };

  // 🔥 Update Profile
  const handleUpdateProfile = async () => {
    try {
      setIsProcessing(true);
      const res = await axios.put(`http://localhost:5000/api/auth/profile/${user.id}`, {
        name: editName,
        email: editEmail,
        profilePhoto: editProfilePhoto
      });
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);
      setIsEditingProfile(false);
      alert("✅ Profile updated successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update profile");
    } finally {
      setIsProcessing(false);
    }
  };

  // 🔥 Delete
  const deleteSub = async (id) => {
    await axios.delete(`http://localhost:5000/api/subscriptions/${id}`);
    fetchSubs();
  };

  // 🔥 Chart Data Generation
  const chartData = subs.reduce((acc, sub) => {
    const existing = acc.find((item) => item.name === sub.name);
    if (existing) {
      existing.value += Number(sub.price);
    } else {
      acc.push({ name: sub.name, value: Number(sub.price) });
    }
    return acc;
  }, []);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF19A3', '#19FFA3', '#FF4500', '#2E8B57', '#4682B4'];

  return (
    <div className="main">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>SubTracker</h2>
        <ul>
          <li onClick={() => window.location.href="/dashboard"} style={{ cursor: "pointer" }}>Dashboard</li>
          <li onClick={() => window.location.href="/subscriptions"} style={{ cursor: "pointer" }}>Subscriptions</li>
          <li onClick={() => setShowProfile(true)} style={{ cursor: "pointer" }}>Profile</li>
          <li onClick={() => {
            localStorage.clear();
            window.location.href="/";
          }} style={{ cursor: "pointer" }}>Logout</li>
        </ul>
      </div>

      {/* Profile Modal */}
      {showProfile && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ background: '#1e1e1e', padding: '30px', borderRadius: '15px', width: '350px', textAlign: 'center', color: '#fff', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}>
            <h2 style={{ marginBottom: '20px', color: '#00c49f' }}>User Profile</h2>
            
            {!isEditingProfile ? (
              <>
                <img 
                  src={user?.profilePhoto || `https://ui-avatars.com/api/?name=${user?.name || "User"}&background=random`} 
                  alt="Profile" 
                  style={{ width: '80px', height: '80px', borderRadius: '50%', marginBottom: '15px', border: '2px solid #00c49f', objectFit: 'cover' }} 
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', textAlign: 'left' }}>
                  <p><strong>Name:</strong> {user?.name}</p>
                  <p><strong>Email:</strong> {user?.email}</p>
                  <p><strong>Total Subs:</strong> {subs.length}</p>
                  <p><strong>Monthly Cost:</strong> ₹{totalAmount}</p>
                </div>
                <button className="btn" style={{ marginTop: '20px', width: '100%', background: '#6c63ff' }} onClick={() => setIsEditingProfile(true)}>Edit Profile</button>
                <button className="btn" style={{ marginTop: '10px', width: '100%', background: '#ff4d4d' }} onClick={() => setShowProfile(false)}>Close</button>
              </>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', textAlign: 'left' }}>
                <input 
                  type="text" 
                  value={editProfilePhoto} 
                  onChange={(e) => setEditProfilePhoto(e.target.value)} 
                  placeholder="Profile Photo URL (optional)"
                  style={{ width: '100%', padding: '10px', borderRadius: '5px', border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fff', outline: 'none' }}
                />
                <input 
                  type="text" 
                  value={editName}  
                  onChange={(e) => setEditName(e.target.value)} 
                  placeholder="Full Name"
                  style={{ width: '100%', padding: '10px', borderRadius: '5px', border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fff', outline: 'none' }}
                />
                <input 
                  type="email" 
                  value={editEmail} 
                  onChange={(e) => setEditEmail(e.target.value)} 
                  placeholder="Email"
                  style={{ width: '100%', padding: '10px', borderRadius: '5px', border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fff', outline: 'none' }}
                />
                <button className="btn" style={{ marginTop: '15px', width: '100%', background: '#00c49f' }} onClick={handleUpdateProfile} disabled={isProcessing}>
                  {isProcessing ? "Saving..." : "Save Changes"}
                </button>
                <button className="btn" style={{ marginTop: '10px', width: '100%', background: '#888' }} onClick={() => setIsEditingProfile(false)}>Cancel</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ background: '#1e1e1e', padding: '30px', borderRadius: '15px', width: '350px', textAlign: 'center', color: '#fff', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}>
            <h2 style={{ marginBottom: '15px', color: '#6c63ff' }}>Secure Payment</h2>
            
            <img src={selectedPlatform?.image} alt={selectedPlatform?.name} style={{ width: '50px', height: '50px', objectFit: 'contain', marginBottom: '10px' }} />
            <h4 style={{ marginBottom: '5px' }}>{selectedPlatform?.name} - {selectedPlan?.type}</h4>
            <h2 style={{ color: '#00c49f', marginBottom: '20px' }}>₹{selectedPlan?.price}</h2>

            <div style={{ textAlign: 'left', marginBottom: '20px' }}>
              <p style={{ marginBottom: '10px', fontSize: '14px', color: '#ccc' }}>Method: <strong>{paymentMethod}</strong></p>
              
              {paymentMethod === "Credit Card" || paymentMethod === "Debit Card" ? (
                <>
                  <input type="text" placeholder="Card Number (e.g. 4111...)" style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fff', outline: 'none' }} />
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <input type="text" placeholder="MM/YY" style={{ width: '50%', padding: '10px', borderRadius: '5px', border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fff', outline: 'none' }} />
                    <input type="text" placeholder="CVV" style={{ width: '50%', padding: '10px', borderRadius: '5px', border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fff', outline: 'none' }} />
                  </div>
                </>
              ) : paymentMethod === "UPI" ? (
                <input type="text" placeholder="Enter UPI ID (e.g. user@upi)" style={{ width: '100%', padding: '10px', borderRadius: '5px', border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fff', outline: 'none' }} />
              ) : (
                <p style={{ fontSize: '13px', color: '#888' }}>You will be redirected to the secure {paymentMethod} portal.</p>
              )}
            </div>

            <button 
              className="btn" 
              style={{ width: '100%', background: isProcessing ? '#888' : '#00c49f' }} 
              onClick={processPayment}
              disabled={isProcessing}
            >
              {isProcessing ? "Processing..." : `Pay ₹${selectedPlan?.price}`}
            </button>
            <button 
              className="btn" 
              style={{ width: '100%', background: '#ff4d4d', marginTop: '10px' }} 
              onClick={() => setShowPaymentModal(false)}
              disabled={isProcessing}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="content">

        <div className="header">
          <h2>Welcome, {user?.name}</h2>
        </div>

        {/* Summary */}
        <div className="summary">
          <div className="card">
            <h3>Total Subscriptions</h3>
            <p>{subs.length}</p>
          </div>

          <div className="card">
            <h3>Total Cost</h3>
            <p>₹{totalAmount}</p>
          </div>
        </div>

        {/* 📊 Charts Section */}
        {subs.length > 0 && (
          <div className="charts-container" style={{ width: '100%', height: 350, background: '#1e1e1e', borderRadius: '15px', padding: '20px', marginBottom: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3 style={{ marginBottom: '10px' }}>Cost Breakdown by Platform</h3>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₹${value}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Form */}
        <div className="form">

          <select
            onChange={(e) => {
              const selected = platforms.find(p => p.name === e.target.value);
              setSelectedPlatform(selected);
              setSelectedPlan(null);
            }}
          >
            <option value="">Select Platform</option>
            {platforms.map((p, i) => (
              <option key={i} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>

          {selectedPlatform && (
            <select
              onChange={(e) => {
                const plan = selectedPlatform.plans.find(pl => pl.type === e.target.value);
                setSelectedPlan(plan);
              }}
            >
              <option value="">Select Plan</option>
              {selectedPlatform.plans.map((plan, i) => (
                <option key={i} value={plan.type}>
                  {plan.type} - ₹{plan.price}
                </option>
              ))}
            </select>
          )}

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="">Payment Method</option>
            <option value="Credit Card">Credit Card</option>
            <option value="Debit Card">Debit Card</option>
            <option value="UPI">UPI</option>
            <option value="PayPal">PayPal</option>
            <option value="Net Banking">Net Banking</option>
          </select>

          <button className="btn" onClick={handleAddClick}>
            Add
          </button>
        </div>

        {/* Cards */}
        <div className="grid">
          {subs.map((s) => {
            const status = getDaysLeft(s.renewalDate);

            return (
              <div 
                className="sub-card" 
                key={s._id}
                onClick={() => {
                  const finalUrl = s.url || urlMap[s.name];
                  if (finalUrl) window.open(finalUrl, "_blank");
                  else alert("URL not found for " + s.name);
                }}
                style={{ cursor: "pointer" }}
              >

                <img src={s.image} alt={s.name} />

                <h4>{s.name}</h4>
                <p>{s.planType}</p>
                <p>₹{s.price}</p>
                <p style={{ fontSize: "12px", color: "#ccc" }}>💳 {s.paymentMethod || "N/A"}</p>

                <p className={
                  status === "Expired"
                    ? "red"
                    : status === "Today"
                    ? "orange"
                    : "green"
                }>
                  {status}
                </p>

                <button className="btn" onClick={(e) => { e.stopPropagation(); deleteSub(s._id); }}>
                  Delete
                </button>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;