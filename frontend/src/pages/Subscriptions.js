import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

// 🔥 Platforms with URLs - Add more as needed
const platforms = [
  {
    name: "Netflix",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    url: "https://www.netflix.com"
  },
  {
    name: "Spotify",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
    url: "https://www.spotify.com"
  },
  {
    name: "Amazon Prime Video",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png",
    url: "https://www.primevideo.com"
  },
  {
    name: "Disney+ Hotstar",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Disney%2B_Hotstar_logo.svg",
    url: "https://www.hotstar.com"
  },
  {
    name: "Apple Music",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Apple_Music_icon.svg",
    url: "https://music.apple.com"
  },
  {
    name: "HBO Max",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/17/HBO_Max_Logo.svg",
    url: "https://www.hbomax.com"
  },
  {
    name: "YouTube Premium",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a9/YouTube_TV.svg",
    url: "https://www.youtube.com/premium"
  },
  {
    name: "Microsoft Game Pass",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Xbox_Game_Pass_Logo.svg",
    url: "https://gamepass.com"
  },
  {
    name: "Hulu",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Hulu_Logo.svg",
    url: "https://www.hulu.com"
  },
  {
    name: "Paramount+",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Paramount_Plus.svg",
    url: "https://www.paramountplus.com"
  },
  {
    name: "Peacock",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Peacock_%28streaming_service%29_logo.svg",
    url: "https://www.peacocktv.com"
  },
  {
    name: "Apple TV+",
    image: "https://upload.wikimedia.org/wikipedia/commons/2/28/Apple_TV_Plus_Logo.svg",
    url: "https://tv.apple.com"
  },
  {
    name: "PlayStation Plus",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/00/PlayStation_logo.svg",
    url: "https://www.playstation.com/plus"
  },
  {
    name: "Xbox Game Pass",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Xbox_Game_Pass_Logo.svg",
    url: "https://www.xbox.com/xbox-game-pass"
  },
  {
    name: "Duolingo",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Duolingo_logo.svg",
    url: "https://www.duolingo.com"
  },
  {
    name: "ChatGPT Plus",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
    url: "https://chat.openai.com"
  },
  {
    name: "GitHub Copilot",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg",
    url: "https://github.com/features/copilot"
  },
  {
    name: "Notion",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png",
    url: "https://www.notion.so"
  }
];

function Subscriptions() {
  const [subs, setSubs] = useState([]);
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user?.name || "");
  const [editEmail, setEditEmail] = useState(user?.email || "");
  const [editProfilePhoto, setEditProfilePhoto] = useState(user?.profilePhoto || "");

  // 📥 Fetch subscriptions
  const fetchSubs = async () => {
    try {
      if (!user || !user.id) return;
      const res = await axios.get(`http://localhost:5000/api/subscriptions?userId=${user.id}`);
      console.log("📥 Fetched subscriptions:", res.data); // DEBUG - Shows all subs with URLs
      setSubs(res.data);
    } catch (error) {
      console.error("Error fetching subscriptions:", error);
      alert("Failed to load subscriptions");
    }
  };

  useEffect(() => {
    fetchSubs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ➕ Initial Click
  const handleAddClick = () => {
    if (!selectedPlatform || !date || !paymentMethod) {
      alert("❌ Please select platform, date, and payment method");
      return;
    }
    setShowPaymentModal(true);
  };

  const processPayment = async () => {
    setIsProcessing(true);
    setTimeout(async () => {
      setIsProcessing(false);
      setShowPaymentModal(false);
      
      const subData = {
        userId: user.id,
        name: selectedPlatform.name,
        price: 100, // Or some default mapped price if you prefer
        renewalDate: date,
        image: selectedPlatform.image,
        url: selectedPlatform.url,   // ✅ IMPORTANT - Send URL
        paymentMethod
      };

      setLoading(true);
      try {
        await axios.post("http://localhost:5000/api/subscriptions", subData);
        alert("✅ Subscription added!");
        setSelectedPlatform(null);
        setDate("");
        setPaymentMethod("");
        fetchSubs();
      } catch (error) {
        alert("❌ Failed to add subscription");
      } finally {
        setLoading(false);
      }
    }, 1500);
  };

  // 🗑️ Delete Subscription
  const deleteSub = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/subscriptions/${id}`);
      alert("✅ Deleted successfully!");
      fetchSubs();
    } catch (error) {
      console.error("Error deleting subscription:", error);
      alert("❌ Failed to delete subscription");
    }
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

  // 🔢 Calculate days left until renewal
  const getDaysLeft = (date) => {
    if (!date) return "No date";

    const today = new Date();
    const renewal = new Date(date);

    const diff = Math.ceil((renewal - today) / (1000 * 60 * 60 * 24));

    if (diff < 0) return "🔴 Expired";
    if (diff === 0) return "🟡 Today";
    if (diff <= 3) return `🟠 ${diff} days left`;

    return `🟢 ${diff} days left`;
  };

  return (
    <div className="main">

      {/* 📂 Sidebar Navigation */}
      <div className="sidebar">
        <h2>🎬 SubTracker</h2>
        <ul>
          <li onClick={() => window.location.href="/dashboard"}>📊 Dashboard</li>
          <li onClick={() => window.location.href="/subscriptions"}>🎯 Subscriptions</li>
          <li onClick={() => setShowProfile(true)} style={{ cursor: "pointer" }}>👤 Profile</li>
          <li onClick={() => {
            localStorage.clear();
            window.location.href="/";
          }}>🔓 Logout</li>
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
                  <p><strong>Monthly Cost:</strong> ₹{subs.reduce((sum, s) => sum + Number(s.price), 0)}</p>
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
            <h4 style={{ marginBottom: '5px' }}>{selectedPlatform?.name}</h4>
            <h2 style={{ color: '#00c49f', marginBottom: '20px' }}>₹100</h2>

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
              {isProcessing ? "Processing..." : `Pay ₹100`}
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

      {/* 📝 Main Content */}
      <div className="content">

        <h2>🎯 My Subscriptions</h2>

        {/* ➕ Add Subscription Form */}
        <div className="form">
          <select 
            onChange={(e) => {
              const p = platforms.find(pl => pl.name === e.target.value);
              setSelectedPlatform(p);
            }}
            value={selectedPlatform?.name || ""}
          >
            <option value="">Select Platform</option>
            {platforms.map((p, i) => (
              <option key={i} value={p.name}>{p.name}</option>
            ))}
          </select>

          <input 
            type="date" 
            value={date}
            onChange={(e) => setDate(e.target.value)} 
            placeholder="Renewal Date"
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

          <button 
            className="btn" 
            onClick={handleAddClick}
            disabled={loading}
          >
            {loading ? "Adding..." : "➕ Add"}
          </button>
        </div>

        {/* 📋 Subscription Cards Grid */}
        <div className="grid">
          {subs.length === 0 ? (
            <p style={{ color: "#888", gridColumn: "1 / -1" }}>
              No subscriptions yet. Add one to get started! 🚀
            </p>
          ) : (
            subs.map((s) => {
              // 🔍 Always get URL from platforms list by name
              const platformData = platforms.find(p => p.name === s.name);
              const finalUrl = s.url || platformData?.url;
              
              return (
              <div
                className="sub-card"
                key={s._id}
                onClick={() => {
                  console.log("════════════════════════════════════════════════");
                  console.log("🖱️ CARD CLICKED!");
                  console.log("Subscription Name:", s.name);
                  console.log("URL from DB:", s.url);
                  console.log("URL from platforms list:", platformData?.url);
                  console.log("Final URL to open:", finalUrl);
                  console.log("════════════════════════════════════════════════");
                  
                  if (finalUrl && finalUrl.trim()) {
                    console.log("✅ OPENING:", finalUrl);
                    window.open(finalUrl, "_blank");
                  } else {
                    console.error("❌ NO URL AVAILABLE FOR:", s.name);
                    alert(`❌ Platform URL not available for ${s.name}. Try adding it again.`);
                  }
                }}
                style={{ cursor: "pointer" }}
              >
                {/* Platform Image */}
                <img src={s.image} alt={s.name} />

                {/* Platform Name */}
                <h4>{s.name}</h4>

                {/* Price */}
                <p className="price">₹{s.price}/month</p>

                <p style={{ fontSize: "12px", color: "#ccc" }}>💳 {s.paymentMethod || "N/A"}</p>

                {/* Days Until Renewal */}
                <p className="renewal">{getDaysLeft(s.renewalDate)}</p>

                {/* Delete Button with stopPropagation */}
                <button
                  className="btn btn-delete"
                  onClick={(e) => {
                    e.stopPropagation();   // ✅ PREVENT CARD CLICK
                    deleteSub(s._id);
                  }}
                >
                  🗑️ Delete
                </button>
              </div>
            );
            })
          )}
        </div>

      </div>
    </div>
  );
}

export default Subscriptions;