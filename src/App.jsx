import React, { useState, useEffect } from 'react';
import { Calendar, Search, LogOut, MapPin, Clock, Info, CheckCircle2, Plus, X, Bell, ChevronRight, Sparkles } from 'lucide-react';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from "firebase/firestore"; 
import { signInWithPopup, signOut } from "firebase/auth"; 
import { db, auth, provider } from "./firebase";
import { motion, AnimatePresence } from "framer-motion"; 

const EVENTS_DATA = [
  { id: 1, title: "Voice of ADTU 2026", badge: "Live Auditions", date: "Tomorrow", time: "5:00 PM", location: "Main Auditorium", description: "Preliminary acoustic auditions. Bring your best vocals. Top 10 advance to the Sargam finals!" },
  { id: 2, title: "Tech Symposium", badge: "Computer Science", date: "April 15", time: "10:00 AM", location: "Block C, Room 402", description: "Learn the basics of full-stack web development with React and Node.js. Laptops required." }
];

export default function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('events'); 
  const [isRSVPing, setIsRSVPing] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [lostItems, setLostItems] = useState([]); 
  const [selectedItem, setSelectedItem] = useState(null); 
  const [showReportModal, setShowReportModal] = useState(false); 
  const [reportForm, setReportForm] = useState({ type: 'Lost', title: '', location: '', description: '', contactLoc: '' });

  useEffect(() => {
    const q = query(collection(db, "lostItems"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setLostItems(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setIsFetching(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (activeTab === 'events') {
      setIsFetching(true);
      const timer = setTimeout(() => setIsFetching(false), 600);
      return () => clearTimeout(timer);
    }
  }, [activeTab]);

  const triggerToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000); 
  };

  const handleLogin = async () => {
    try { const result = await signInWithPopup(auth, provider); setUser(result.user); } 
    catch (error) { triggerToast("Login failed. Try again.", "error"); }
  };

  const handleLogout = async () => {
    await signOut(auth); setUser(null); setShowLogoutConfirm(false);
  };

  const handleRSVP = async (eventName) => {
    setIsRSVPing(true);
    try {
      await addDoc(collection(db, "rsvps"), { eventName, studentName: user.displayName, studentEmail: user.email, timestamp: serverTimestamp() });
      triggerToast(`RSVP Confirmed for ${eventName}`); 
    } catch (error) { triggerToast("Database Error.", "error"); }
    setIsRSVPing(false);
  };

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    if (!reportForm.title || !reportForm.location) return triggerToast("Please fill in all fields.", "error");
    const contactInfo = reportForm.type === 'Found' ? 'Admin Office' : (reportForm.contactLoc || user.email);
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    try {
      await addDoc(collection(db, "lostItems"), {
        type: reportForm.type, title: reportForm.title, location: reportForm.location, date: today, description: reportForm.description, contactLoc: contactInfo, reportedBy: user.email, timestamp: serverTimestamp()
      });
      triggerToast(reportForm.type === 'Found' ? "Reported to Admin Office." : "Item posted to board.", "success");
      setReportForm({ type: 'Lost', title: '', location: '', description: '', contactLoc: '' });
      setShowReportModal(false);
    } catch (error) { triggerToast("Error saving to database.", "error"); }
  };

  // --- 2026 SPATIAL / AURORA DESIGN SYSTEM ---
  const theme = {
    bgBase: '#09090B', 
    glass: 'rgba(255, 255, 255, 0.04)',
    glassStrong: 'rgba(255, 255, 255, 0.08)',
    borderSubtle: 'rgba(255, 255, 255, 0.06)',
    borderHighlight: 'rgba(255, 255, 255, 0.15)',
    textPrimary: '#FAFAFA',
    textSecondary: '#A1A1AA',
    accent1: '#6366F1', // Indigo
    accent2: '#EC4899', // Pink
  };

  const styles = {
    // 1. We removed the padding and changed minHeight to 100dvh (Dynamic Viewport Height)
    background: { backgroundColor: '#000', height: '100dvh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"Inter", -apple-system, sans-serif', position: 'relative', overflow: 'hidden' },
    
    aurora1: { position: 'absolute', top: '-10%', left: '-10%', width: '400px', height: '400px', background: theme.accent1, borderRadius: '50%', filter: 'blur(140px)', opacity: 0.25, zIndex: 0 },
    aurora2: { position: 'absolute', bottom: '-10%', right: '-10%', width: '400px', height: '400px', background: theme.accent2, borderRadius: '50%', filter: 'blur(140px)', opacity: 0.2, zIndex: 0 },
    
    // 2. We removed the fake border, border-radius, and box-shadow. It now takes 100% height and width.
    // (We kept a maxWidth of 500px so if you open it on a laptop, it doesn't stretch 15 inches wide)
    mobilePhone: { width: '100%', maxWidth: '500px', height: '100%', backgroundColor: theme.bgBase, display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1 },
    
    // 3. Added safe-area spacing to the top for physical phone notches
    header: { paddingTop: 'max(40px, env(safe-area-inset-top))', paddingLeft: '24px', paddingRight: '24px', paddingBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 10 },
    contentArea: { padding: '0 20px 120px', flex: 1, overflowY: 'auto', overflowX: 'hidden' }, 
    
    card: { backgroundColor: theme.glass, backdropFilter: 'blur(32px)', WebkitBackdropFilter: 'blur(32px)', borderRadius: '32px', padding: '24px', marginBottom: '16px', border: `1px solid ${theme.borderSubtle}`, borderTop: `1px solid ${theme.borderHighlight}`, boxShadow: 'inset 0 0 20px rgba(255,255,255,0.01), 0 8px 32px rgba(0,0,0,0.4)' },
    
    primaryBtn: { background: `linear-gradient(135deg, ${theme.accent1} 0%, #8B5CF6 100%)`, color: '#fff', border: 'none', borderRadius: '100px', padding: '16px', fontWeight: '700', fontSize: '15px', cursor: 'pointer', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', transition: 'transform 0.2s', boxShadow: '0 8px 24px rgba(99, 102, 241, 0.3)' },
    secondaryBtn: { backgroundColor: theme.glassStrong, color: theme.textPrimary, border: `1px solid ${theme.borderSubtle}`, borderRadius: '100px', padding: '16px', fontWeight: '600', fontSize: '15px', cursor: 'pointer', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' },
    
    // 4. Adjusted the bottom nav to account for actual phone screens (safe area inset bottom)
    bottomNav: { position: 'absolute', bottom: 'max(24px, env(safe-area-inset-bottom))', left: '50%', transform: 'translateX(-50%)', height: '72px', width: '90%', backgroundColor: 'rgba(24, 24, 27, 0.6)', backdropFilter: 'blur(32px)', WebkitBackdropFilter: 'blur(32px)', borderRadius: '100px', border: `1px solid ${theme.borderSubtle}`, borderTop: `1px solid ${theme.borderHighlight}`, display: 'flex', justifyContent: 'space-evenly', alignItems: 'center', zIndex: 50, boxShadow: '0 20px 40px rgba(0,0,0,0.5)' },
    navBtn: (isActive) => ({ display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'none', border: 'none', color: isActive ? '#FFF' : '#71717A', transition: 'color 0.3s' }),
    
    modalOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', zIndex: 100, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' },
    bottomSheet: { backgroundColor: 'rgba(24, 24, 27, 0.85)', backdropFilter: 'blur(40px)', WebkitBackdropFilter: 'blur(40px)', width: '100%', borderTopLeftRadius: '40px', borderTopRightRadius: '40px', padding: '24px 24px max(48px, env(safe-area-inset-bottom))', border: `1px solid ${theme.borderSubtle}`, borderTop: `1px solid ${theme.borderHighlight}`, boxShadow: '0 -10px 40px rgba(0,0,0,0.3)', maxHeight: '90vh', overflowY: 'auto' },
    sheetHandle: { width: '48px', height: '6px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '100px', margin: '0 auto 24px' },
    
    input: { width: '100%', padding: '16px 20px', borderRadius: '20px', border: `1px solid ${theme.borderSubtle}`, outline: 'none', fontSize: '15px', backgroundColor: 'rgba(0,0,0,0.2)', color: theme.textPrimary, marginBottom: '16px', boxSizing: 'border-box', transition: 'border 0.3s ease' },
    
    toast: { position: 'absolute', top: 'max(16px, env(safe-area-inset-top))', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'rgba(24, 24, 27, 0.8)', backdropFilter: 'blur(20px)', border: `1px solid ${theme.borderSubtle}`, color: '#fff', padding: '12px 24px', borderRadius: '100px', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 8px 32px rgba(0,0,0,0.4)', zIndex: 999, width: 'max-content', maxWidth: '90%' },
    skeletonBox: { backgroundColor: theme.glassStrong, borderRadius: '12px', width: '100%', marginBottom: '12px' }
  };

  const SkeletonCard = () => (
    <motion.div animate={{ opacity: [0.3, 0.7, 0.3] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }} style={styles.card}>
      <div style={{ ...styles.skeletonBox, height: '140px', borderRadius: '24px' }}></div>
      <div style={{ ...styles.skeletonBox, height: '24px', width: '40%', borderRadius: '100px' }}></div>
      <div style={{ ...styles.skeletonBox, height: '20px', width: '80%' }}></div>
    </motion.div>
  );

  // --- LOGIN SCREEN ---
  if (!user) {
    return (
      <div style={styles.background}>
        <div style={styles.aurora1}></div><div style={styles.aurora2}></div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{...styles.mobilePhone, justifyContent: 'center', padding: '40px', textAlign: 'center'}}>
           <div style={{width: '72px', height: '72px', background: `linear-gradient(135deg, ${theme.accent1} 0%, ${theme.accent2} 100%)`, borderRadius: '24px', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 32px rgba(99, 102, 241, 0.4)'}}>
             <Sparkles size={32} color="#FFF" />
           </div>
           <h1 style={{fontSize: '36px', marginBottom: '8px', fontWeight: '800', color: theme.textPrimary, letterSpacing: '-1px'}}>CampusConnect</h1>
           <p style={{color: theme.textSecondary, marginBottom: '48px', fontSize: '15px', fontWeight: '500'}}>Assam down town University</p>
           <motion.button whileTap={{ scale: 0.97 }} style={styles.primaryBtn} onClick={handleLogin}>
              Authenticate via Google
           </motion.button>
        </motion.div>
      </div>
    )
  }

  // --- MAIN APP SCREEN ---
  return (
    <div style={styles.background}>
      <div style={styles.aurora1}></div><div style={styles.aurora2}></div>
      <div style={styles.mobilePhone}>
        
        <AnimatePresence>
          {toast.show && (
            <motion.div initial={{ y: -50, opacity: 0, x: '-50%' }} animate={{ y: 0, opacity: 1, x: '-50%' }} exit={{ y: -50, opacity: 0, x: '-50%' }} style={styles.toast}>
              <CheckCircle2 size={16} color={toast.type === 'error' ? '#EF4444' : '#10B981'} />
              <p style={{ margin: 0, fontSize: '14px', fontWeight: '600' }}>{toast.message}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div style={styles.header}>
          <div>
            <h1 style={{ margin: '0 0 4px 0', fontSize: '22px', fontWeight: '800', color: theme.textPrimary, letterSpacing: '-0.5px' }}>CampusConnect</h1>
            <p style={{ margin: '0', color: theme.textSecondary, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Sparkles size={14} color={theme.accent1}/> Smart Feed
            </p>
          </div>
          <div style={{width: '44px', height: '44px', borderRadius: '16px', backgroundImage: `url(${user.photoURL})`, backgroundSize: 'cover', border: `1px solid ${theme.borderSubtle}`}} />
        </div>

        <div style={styles.contentArea}>
          <AnimatePresence mode="wait">
            
            {/* EVENTS FEED */}
            {activeTab === 'events' && (
              <motion.div key="events" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {isFetching ? (<><SkeletonCard /><SkeletonCard /></>) : (
                  EVENTS_DATA.map((event) => (
                    <div key={event.id} style={styles.card}>
                      <span style={{ display: 'inline-block', padding: '6px 12px', backgroundColor: 'rgba(99, 102, 241, 0.15)', color: '#818CF8', borderRadius: '100px', fontSize: '12px', fontWeight: '700', marginBottom: '16px', border: '1px solid rgba(99, 102, 241, 0.3)' }}>{event.badge}</span>
                      <h3 style={{ margin: '0 0 16px 0', fontSize: '24px', color: theme.textPrimary, fontWeight: '800', letterSpacing: '-0.5px' }}>{event.title}</h3>
                      
                      <div style={{display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px'}}>
                        <div style={{display: 'flex', alignItems: 'center', gap: '12px', color: theme.textSecondary, fontSize: '14px'}}><div style={{background: theme.glassStrong, padding: '8px', borderRadius: '10px'}}><Calendar size={16} color="#FAFAFA" /></div> <span style={{fontWeight: '500'}}>{event.date}, {event.time}</span></div>
                        <div style={{display: 'flex', alignItems: 'center', gap: '12px', color: theme.textSecondary, fontSize: '14px'}}><div style={{background: theme.glassStrong, padding: '8px', borderRadius: '10px'}}><MapPin size={16} color="#FAFAFA" /></div> <span style={{fontWeight: '500'}}>{event.location}</span></div>
                      </div>

                      <p style={{margin: '0 0 24px 0', fontSize: '15px', color: theme.textSecondary, lineHeight: '1.6'}}>{event.description}</p>

                      <motion.button whileTap={{ scale: 0.97 }} style={styles.primaryBtn} onClick={() => handleRSVP(event.title)} disabled={isRSVPing}>
                        {isRSVPing ? "Securing Spot..." : "RSVP"} <ChevronRight size={18} />
                      </motion.button>
                    </div>
                  ))
                )}
              </motion.div>
            )}

            {/* LOST & FOUND FEED */}
            {activeTab === 'lostfound' && (
              <motion.div key="lostfound" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <motion.button whileTap={{ scale: 0.97 }} onClick={() => setShowReportModal(true)} style={{ width: '100%', padding: '20px', background: theme.glass, border: `1px dashed ${theme.borderHighlight}`, borderRadius: '24px', color: theme.textPrimary, fontWeight: '600', fontSize: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '24px' }}>
                  <Plus size={20} /> Report Found or Lost Item
                </motion.button>
                
                {isFetching ? (<><SkeletonCard /><SkeletonCard /></>) : lostItems.length === 0 ? (
                  <div style={{textAlign: 'center', padding: '60px 20px', color: theme.textSecondary}}>
                     <Search size={48} style={{margin: '0 auto 16px', opacity: 0.3}} />
                     <p style={{fontSize: '15px', fontWeight: '500'}}>No items reported yet.</p>
                  </div>
                ) : (
                  lostItems.map((item) => {
                    const isLost = item.type === 'Lost';
                    return (
                      <div key={item.id} style={styles.card}>
                        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: '16px'}}>
                          <span style={{ display: 'inline-block', padding: '6px 16px', borderRadius: '100px', fontSize: '12px', fontWeight: '700', backgroundColor: isLost ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)', color: isLost ? '#F87171' : '#34D399', border: `1px solid ${isLost ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'}` }}>
                            {item.type}
                          </span>
                          <span style={{fontSize:'12px', color:theme.textSecondary, fontWeight: '500'}}>{item.date}</span>
                        </div>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '22px', color: theme.textPrimary, fontWeight: '800', letterSpacing: '-0.5px' }}>{item.title}</h3>
                        
                        <div style={{display: 'flex', alignItems: 'center', gap: '8px', color: theme.textSecondary, fontSize: '14px', fontWeight: '500', marginBottom:'16px'}}><MapPin size={16} /> <span>{item.location}</span></div>
                        <p style={{margin: '0 0 24px 0', fontSize: '15px', color: theme.textSecondary, lineHeight: '1.6'}}>{item.description}</p>

                        <motion.button whileTap={{ scale: 0.97 }} style={styles.secondaryBtn} onClick={() => setSelectedItem(item)}>
                          {isLost ? "I Found This" : "Claim Item"}
                        </motion.button>
                      </div>
                    );
                  })
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 2026 FLOATING GLASS NAV */}
        <div style={styles.bottomNav}>
          <button style={styles.navBtn(activeTab === 'events')} onClick={() => setActiveTab('events')}>
            <Calendar size={24} strokeWidth={activeTab === 'events' ? 2.5 : 2} />
          </button>
          <button style={styles.navBtn(activeTab === 'lostfound')} onClick={() => setActiveTab('lostfound')}>
            <Search size={24} strokeWidth={activeTab === 'lostfound' ? 2.5 : 2} />
          </button>
          <button style={styles.navBtn(false)} onClick={() => setShowLogoutConfirm(true)}>
            <LogOut size={24} strokeWidth={2} />
          </button>
        </div>

        {/* SPATIAL BOTTOM SHEET: Report */}
        <AnimatePresence>
          {showReportModal && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={styles.modalOverlay} onClick={() => setShowReportModal(false)}>
               <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} style={styles.bottomSheet} onClick={e => e.stopPropagation()}>
                 <div style={styles.sheetHandle}></div>
                 <h3 style={{fontSize: '24px', fontWeight: '800', color: theme.textPrimary, margin: '0 0 24px 0', letterSpacing: '-1px'}}>Report Item</h3>
                 
                 <form onSubmit={handleReportSubmit}>
                   <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', background:'rgba(0,0,0,0.3)', padding:'6px', borderRadius:'24px', border: `1px solid ${theme.borderSubtle}` }}>
                     <button type="button" onClick={() => setReportForm({...reportForm, type: 'Lost'})} style={{ flex: 1, padding: '14px', borderRadius: '20px', fontWeight: '600', border: 'none', backgroundColor: reportForm.type === 'Lost' ? theme.glassStrong : 'transparent', color: reportForm.type === 'Lost' ? '#FFF' : theme.textSecondary, cursor: 'pointer', border: reportForm.type === 'Lost' ? `1px solid ${theme.borderHighlight}` : '1px solid transparent' }}>I Lost It</button>
                     <button type="button" onClick={() => setReportForm({...reportForm, type: 'Found'})} style={{ flex: 1, padding: '14px', borderRadius: '20px', fontWeight: '600', border: 'none', backgroundColor: reportForm.type === 'Found' ? theme.glassStrong : 'transparent', color: reportForm.type === 'Found' ? '#FFF' : theme.textSecondary, cursor: 'pointer', border: reportForm.type === 'Found' ? `1px solid ${theme.borderHighlight}` : '1px solid transparent' }}>I Found It</button>
                   </div>

                   <input style={styles.input} placeholder="Item Name (e.g. ID Card)" value={reportForm.title} onChange={(e) => setReportForm({...reportForm, title: e.target.value})} required />
                   <input style={styles.input} placeholder="Location" value={reportForm.location} onChange={(e) => setReportForm({...reportForm, location: e.target.value})} required />
                   <textarea style={{...styles.input, minHeight: '120px', resize: 'none'}} placeholder="Description (Color, brand, etc.)" value={reportForm.description} onChange={(e) => setReportForm({...reportForm, description: e.target.value})} required />
                   
                   {reportForm.type === 'Lost' && (
                     <input style={styles.input} placeholder={`Contact Email (${user.email})`} value={reportForm.contactLoc} onChange={(e) => setReportForm({...reportForm, contactLoc: e.target.value})} />
                   )}
                   
                   <motion.button whileTap={{ scale: 0.97 }} type="submit" style={{...styles.primaryBtn, marginTop: '16px'}}>Post to Board</motion.button>
                 </form>
               </motion.div>
             </motion.div>
          )}
        </AnimatePresence>

        {/* SPATIAL BOTTOM SHEET: Claim / Logout */}
        <AnimatePresence>
          {selectedItem && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={styles.modalOverlay} onClick={() => setSelectedItem(null)}>
               <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} style={styles.bottomSheet} onClick={e => e.stopPropagation()}>
                 <div style={styles.sheetHandle}></div>
                 <h3 style={{fontSize: '24px', fontWeight: '800', color: theme.textPrimary, margin: '0 0 12px 0', letterSpacing: '-1px'}}>{selectedItem.type === 'Found' ? 'Claim Item' : 'Contact Owner'}</h3>
                 <p style={{margin: '0 0 32px 0', fontSize: '15px', color: theme.textSecondary, lineHeight: '1.5'}}>{selectedItem.type === 'Found' ? `This item is safe. Pick it up at:` : `Reach out to the owner at:`}</p>
                 <div style={{background: 'rgba(0,0,0,0.3)', padding: '24px', borderRadius: '24px', border: `1px solid ${theme.borderSubtle}`, fontWeight: '600', color: '#FFF', marginBottom: '32px', fontSize: '16px', textAlign: 'center'}}>{selectedItem.contactLoc}</div>
                 <button onClick={() => setSelectedItem(null)} style={styles.primaryBtn}>Done</button>
               </motion.div>
             </motion.div>
          )}
          {showLogoutConfirm && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={styles.modalOverlay} onClick={() => setShowLogoutConfirm(false)}>
               <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} style={styles.bottomSheet} onClick={e => e.stopPropagation()}>
                 <div style={styles.sheetHandle}></div>
                 <h3 style={{fontSize: '24px', fontWeight: '800', color: theme.textPrimary, margin: '0 0 12px 0', letterSpacing: '-1px'}}>Profile Settings</h3>
                 <p style={{margin: '0 0 32px 0', fontSize: '15px', color: theme.textSecondary}}>Signed in as {user.email}</p>
                 <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
                   <button onClick={handleLogout} style={{...styles.primaryBtn, background: 'rgba(239, 68, 68, 0.2)', color: '#F87171', border: '1px solid rgba(239, 68, 68, 0.4)', boxShadow: 'none'}}>Sign Out</button>
                   <button onClick={() => setShowLogoutConfirm(false)} style={styles.secondaryBtn}>Cancel</button>
                 </div>
               </motion.div>
             </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}