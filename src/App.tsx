/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  Ticket, 
  Music, 
  Film, 
  Palette, 
  Calendar, 
  MapPin, 
  ChevronRight, 
  ChevronLeft,
  Star, 
  Clock,
  ShoppingBag,
  X,
  CreditCard,
  QrCode,
  Smartphone,
  Check,
  Sparkles,
  User,
  LogOut,
  Settings,
  Mail,
  History,
  Send,
  Fingerprint,
  Globe,
  Phone,
  UserCircle,
  Moon,
  Sun,
  FileText,
  Bell,
  Shield,
  Trash2,
  AlertTriangle,
  Loader2,
  Wallet,
  Plus
} from "lucide-react";
import { cn } from "@/src/lib/utils";

// --- Types ---
type Category = "Movies" | "Concerts" | "Exhibitions" | "Passes" | "Navratri";

interface EventItem {
  id: string;
  title: string;
  category: Category;
  image: string;
  location: string;
  date: string;
  price: number;
  rating?: number;
  duration?: string;
  tags: string[];
  isFeatured?: boolean;
}

interface CartItem {
  event: EventItem;
  quantity: number;
}

// --- Mock Data ---
// --- Constants ---

const LOCATION_DATA: any = {
  "India": {
    "Gujarat": ["Ahmedabad", "Rajkot", "Surat"],
    "Uttar Pradesh": ["Agra", "Lucknow", "Kasganj"]
  },
  "USA": {
    "California": ["Los Angeles", "San Francisco", "San Diego"],
    "New York": ["New York City", "Buffalo", "Rochester"]
  }
};

const BUY_HISTORY = [
  {
    id: "bh1",
    title: "Interstellar: 10th Anniversary",
    category: "Movies",
    date: "Mar 25, 2026",
    price: 450,
    status: "Bought"
  },
  {
    id: "bh2",
    title: "Neon Nights: Electronic Tour",
    category: "Concerts",
    date: "Mar 20, 2026",
    price: 2499,
    status: "Bought"
  },
  {
    id: "bh3",
    title: "Future Tech Expo 2026",
    category: "Exhibitions",
    date: "Mar 15, 2026",
    price: 999,
    status: "Sold"
  }
];

const EVENTS: EventItem[] = [
  {
    id: "c3",
    title: "Aditya Gadhvi Live: Folk & Fusion",
    category: "Concerts",
    image: "https://picsum.photos/seed/aditya/1200/800",
    location: "Sardar Patel Stadium, Ahmedabad",
    date: "Dec 20, 7:30 PM",
    price: 1999,
    rating: 4.9,
    tags: ["Folk", "Fusion", "Live"],
    isFeatured: true
  },
  {
    id: "m1",
    title: "Interstellar: 10th Anniversary",
    category: "Movies",
    image: "https://picsum.photos/seed/interstellar/800/1200",
    location: "IMAX Grand Central",
    date: "Today, 8:00 PM",
    price: 450,
    rating: 4.9,
    duration: "2h 49m",
    tags: ["Sci-Fi", "Drama"]
  },
  {
    id: "m2",
    title: "The Silent Echo",
    category: "Movies",
    image: "https://picsum.photos/seed/echo/800/1200",
    location: "Cinema Paradiso",
    date: "Tomorrow, 6:30 PM",
    price: 350,
    rating: 4.5,
    duration: "1h 52m",
    tags: ["Thriller", "Mystery"]
  },
  {
    id: "c1",
    title: "Neon Nights: Electronic Tour",
    category: "Concerts",
    image: "https://picsum.photos/seed/neon/1200/800",
    location: "The Arena",
    date: "Oct 12, 9:00 PM",
    price: 2499,
    tags: ["Electronic", "Live"]
  },
  {
    id: "c2",
    title: "Acoustic Sessions: Luna Bay",
    category: "Concerts",
    image: "https://picsum.photos/seed/acoustic/1200/800",
    location: "Harbor Hall",
    date: "Oct 15, 7:00 PM",
    price: 1299,
    tags: ["Indie", "Acoustic"]
  },
  {
    id: "e1",
    title: "Modernism & Beyond",
    category: "Exhibitions",
    image: "https://picsum.photos/seed/art/1200/800",
    location: "City Art Museum",
    date: "Daily, 10 AM - 6 PM",
    price: 750,
    tags: ["Art", "History"]
  },
  {
    id: "e2",
    title: "Future Tech Expo 2026",
    category: "Exhibitions",
    image: "https://picsum.photos/seed/tech/1200/800",
    location: "Convention Center",
    date: "Nov 5-8",
    price: 999,
    tags: ["Tech", "Innovation"]
  },
  {
    id: "p1",
    title: "All-Access City Pass",
    category: "Passes",
    image: "https://picsum.photos/seed/pass/1200/800",
    location: "Multiple Locations",
    date: "Valid 30 Days",
    price: 4999,
    tags: ["Bundle", "Savings"]
  },
  {
    id: "n1",
    title: "United Way Garba 2026",
    category: "Navratri",
    image: "https://picsum.photos/seed/garba1/1200/800",
    location: "Alembic Ground, Vadodara",
    date: "Oct 10-19, 8:00 PM",
    price: 3500,
    rating: 4.9,
    tags: ["Festive", "Traditional", "Garba"]
  },
  {
    id: "n2",
    title: "Falguni Pathak Live: Dandiya Night",
    category: "Navratri",
    image: "https://picsum.photos/seed/garba2/1200/800",
    location: "Late Shri Pramod Mahajan Ground",
    date: "Oct 12, 7:00 PM",
    price: 1500,
    rating: 4.8,
    tags: ["Music", "Dance", "Dandiya"]
  }
];

// --- Components ---

const Navbar = ({ cartCount, onProfileClick, onCartClick }: { cartCount: number, onProfileClick: () => void, onCartClick: () => void }) => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-xl border-b border-white/5 px-6 py-4">
    <div className="max-w-7xl mx-auto flex items-center justify-between">
      <div className="flex items-center gap-2" title="PassPort Home">
        <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center">
          <Ticket className="text-black w-6 h-6" />
        </div>
        <span className="font-display font-bold text-2xl tracking-tight">PassPort</span>
      </div>
      
      <div className="hidden md:flex items-center bg-card rounded-full px-4 py-2 w-96 border border-white/5" title="Search for events">
        <Search className="w-4 h-4 text-muted mr-2" />
        <input 
          type="text" 
          placeholder="Search movies, concerts, events..." 
          className="bg-transparent border-none outline-none text-sm w-full text-white placeholder:text-muted"
        />
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => {
            const uid = prompt("Enter your Account UID to login:");
            if (uid === "USR-7829-X921") {
              alert("Login successful! Welcome back, Vaidik.");
            } else if (uid) {
              alert("Invalid UID. Please try again.");
            }
          }}
          className="hidden lg:flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-full text-[10px] font-bold uppercase tracking-widest text-white transition-all"
          title="Login using your unique Account UID"
        >
          <Fingerprint className="w-3 h-3" />
          Login with UID
        </button>
        <button 
          onClick={onCartClick}
          className="relative p-2 hover:bg-card rounded-full transition-colors" 
          title="Shopping Bag"
        >
          <ShoppingBag className="w-6 h-6" />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 w-5 h-5 bg-white text-black text-[10px] font-bold rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
        <button 
          onClick={onProfileClick}
          className="w-10 h-10 bg-card rounded-full border border-white/5 flex items-center justify-center overflow-hidden hover:border-white/20 transition-all"
          title="My Profile"
        >
          <img src="https://picsum.photos/seed/vaidik/100" alt="User" referrerPolicy="no-referrer" />
        </button>
      </div>
    </div>
  </nav>
);

const CategoryPill = ({ label, icon: Icon, active, onClick }: any) => (
  <button 
    onClick={onClick}
    title={label}
    className={cn(
      "flex items-center gap-2 px-6 py-3 rounded-2xl font-medium text-sm transition-all whitespace-nowrap",
      active 
        ? "bg-white text-black shadow-lg shadow-white/10 scale-105" 
        : "bg-card text-white border border-white/5 hover:bg-white/10"
    )}
  >
    <Icon className="w-4 h-4" />
    {label}
  </button>
);

const EventCard = ({ event, onClick }: { event: EventItem, onClick: () => void, key?: string }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.95 }}
    onClick={onClick}
    className="group cursor-pointer"
  >
    <div className="relative aspect-[3/4] rounded-[32px] overflow-hidden mb-4">
      <img 
        src={event.image} 
        alt={event.title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white">
        {event.category}
      </div>
      {event.isFeatured && (
        <div className="absolute top-4 left-4 bg-white text-black px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 shadow-lg">
          <Sparkles className="w-3 h-3" />
          Featured
        </div>
      )}
      {event.rating && (
        <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg text-white text-xs border border-white/10">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          {event.rating}
        </div>
      )}
    </div>
    <h3 className="font-display font-bold text-lg leading-tight mb-1 group-hover:text-muted transition-colors">
      {event.title}
    </h3>
    <div className="flex items-center gap-4 text-xs text-muted font-medium">
      <div className="flex items-center gap-1">
        <MapPin className="w-3 h-3" />
        {event.location}
      </div>
      <div className="flex items-center gap-1">
        <Calendar className="w-3 h-3" />
        {event.date}
      </div>
    </div>
    <div className="mt-3 flex items-center justify-between">
      <span className="font-bold text-xl">₹{event.price}</span>
      <button className="p-2 bg-card rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-white hover:text-black" title="View Details">
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  </motion.div>
);

const BookingModal = ({ event, onClose, onBook }: any) => {
  const [quantity, setQuantity] = useState(1);
  
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-card w-full max-w-4xl rounded-[48px] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 border border-white/5"
      >
        <div className="relative h-64 md:h-auto">
          <img 
            src={event.image} 
            alt={event.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <button 
            onClick={onClose}
            className="absolute top-6 left-6 p-3 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-black/60 transition-colors"
            title="Close"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-12 flex flex-col">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-muted mb-2 block">
              {event.category} • {event.tags.join(", ")}
            </span>
            <h2 className="font-display text-4xl font-bold leading-tight mb-4 text-white">{event.title}</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-muted">
                <MapPin className="w-5 h-5" />
                <span className="font-medium">{event.location}</span>
              </div>
              <div className="flex items-center gap-3 text-muted">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">{event.date}</span>
              </div>
              {event.duration && (
                <div className="flex items-center gap-3 text-muted">
                  <Clock className="w-5 h-5" />
                  <span className="font-medium">{event.duration}</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="mt-auto">
            <div className="flex items-center justify-between mb-8 p-6 bg-surface rounded-3xl border border-white/5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted mb-1">Quantity</p>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    title="Decrease Quantity"
                    className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors text-white"
                  >
                    -
                  </button>
                  <span className="font-bold text-xl text-white">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    title="Increase Quantity"
                    className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors text-white"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold uppercase tracking-widest text-muted mb-1">Total Price</p>
                <p className="text-3xl font-bold text-white">₹{event.price * quantity}</p>
              </div>
            </div>
            
            <button 
              onClick={() => onBook(quantity)}
              className="w-full py-6 bg-white text-black rounded-3xl font-bold text-lg flex items-center justify-center gap-3 hover:opacity-90 transition-opacity"
            >
              <CreditCard className="w-6 h-6" />
              Confirm Booking
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProfileModal = ({ onClose, onLogout, bookedTickets }: any) => {
  const [view, setView] = useState<"main" | "my-profile" | "settings" | "language" | "delete-confirm" | "buy-history" | "transfer-tickets" | "my-wallet" | "my-tickets">("main");
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [walletBalance, setWalletBalance] = useState(2500);
  const [deleteConfirmData, setDeleteConfirmData] = useState({ id: "", password: "" });
  const [transferData, setTransferData] = useState({ recipientIdentifier: "", ticketCount: 1 });
  const [profileData, setProfileData] = useState({
    name: "Vaidik",
    surname: "Trivedi",
    age: "24",
    country: "India",
    state: "Gujarat",
    city: "Ahmedabad",
    mobile: "+91 98765 43210"
  });

  const handleBack = () => {
    if (view === "main") {
      onClose();
    } else {
      setView("main");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
      onClick={handleBack}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-card w-full max-w-md max-h-[85vh] rounded-[48px] overflow-hidden shadow-2xl border border-white/5 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-32 bg-gradient-to-r from-zinc-800 to-zinc-900">
          <button 
            onClick={handleBack}
            className="absolute top-6 left-6 p-2 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-black/40 transition-colors"
            title="Back"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-black/40 transition-colors"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="px-8 pb-8 -mt-12 flex-1 overflow-y-auto no-scrollbar">
          <AnimatePresence mode="wait">
            {view === "main" ? (
              <motion.div
                key="main"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <div className="flex flex-col items-center text-center mb-8">
                  <div className="w-24 h-24 rounded-[32px] border-4 border-card overflow-hidden mb-4 shadow-xl">
                    <img src="https://picsum.photos/seed/vaidik/200" alt="Vaidik" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">{profileData.name} {profileData.surname}</h2>
                  <div className="flex flex-col items-center gap-1 mt-1">
                    <p className="text-muted text-sm flex items-center gap-1">
                      <Mail className="w-3 h-3" /> vaidiktrivedi1177@gmail.com
                    </p>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText("USR-7829-X921");
                        alert("UID Copied to clipboard!");
                      }}
                      className="text-[10px] font-mono text-white/40 bg-white/5 px-2 py-0.5 rounded-full border border-white/5 hover:bg-white/10 hover:text-white/60 transition-all flex items-center gap-1"
                      title="Click to copy UID"
                    >
                      UID: USR-7829-X921
                      <Fingerprint className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2 mb-8">
                  <ProfileItem icon={User} label="My Profile" onClick={() => setView("my-profile")} />
                  <ProfileItem icon={Ticket} label="My Tickets" onClick={() => setView("my-tickets")} />
                  <ProfileItem icon={Wallet} label="My Wallet" onClick={() => setView("my-wallet")} />
                  <ProfileItem icon={Settings} label="Settings" onClick={() => setView("settings")} />
                  <ProfileItem icon={History} label="Buy History" onClick={() => setView("buy-history")} />
                  <ProfileItem icon={Send} label="Transfer Tickets" onClick={() => setView("transfer-tickets")} />
                  <ProfileItem icon={Globe} label="Language" onClick={() => setView("language")} title="Choose your language" />
                </div>
                
                <button 
                  className="w-full mt-4 flex items-center justify-center gap-2 py-4 text-red-400 rounded-2xl font-bold text-sm bg-red-400/5 hover:bg-red-400/10 transition-colors"
                  title="Log Out of your account"
                >
                  <LogOut className="w-4 h-4" />
                  Log Out
                </button>
              </motion.div>
            ) : view === "my-profile" ? (
              <motion.div
                key="my-profile"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="mb-8">
                  <h2 className="font-display text-2xl font-bold text-white mb-2">My Profile</h2>
                  <p className="text-muted text-sm">Update your personal information</p>
                </div>

                  <div className="space-y-4">
                    <div className="bg-surface rounded-2xl border border-white/5 p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-card rounded-xl flex items-center justify-center">
                          <Fingerprint className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-sm text-white">Account UID</p>
                          <p className="font-mono text-[10px] text-muted">USR-7829-X921</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText("USR-7829-X921");
                          alert("UID Copied to clipboard!");
                        }}
                        className="text-[10px] font-bold text-muted hover:text-white transition-colors"
                        title="Copy UID"
                      >
                        COPY
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                    <ProfileInput 
                      label="Name" 
                      value={profileData.name} 
                      onChange={(v: string) => setProfileData({...profileData, name: v})} 
                    />
                    <ProfileInput 
                      label="Surname" 
                      value={profileData.surname} 
                      onChange={(v: string) => setProfileData({...profileData, surname: v})} 
                    />
                  </div>
                  <ProfileInput 
                    label="Age" 
                    value={profileData.age} 
                    onChange={(v: string) => setProfileData({...profileData, age: v})} 
                  />
                  
                  <div className="space-y-4">
                    <ProfileSelect 
                      label="Country" 
                      value={profileData.country} 
                      options={Object.keys(LOCATION_DATA)}
                      icon={Globe}
                      onChange={(v: string) => {
                        const firstState = Object.keys(LOCATION_DATA[v])[0];
                        const firstCity = LOCATION_DATA[v][firstState][0];
                        setProfileData({...profileData, country: v, state: firstState, city: firstCity});
                      }} 
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <ProfileSelect 
                        label="State" 
                        value={profileData.state} 
                        options={Object.keys(LOCATION_DATA[profileData.country] || {})}
                        icon={MapPin}
                        onChange={(v: string) => {
                          const firstCity = LOCATION_DATA[profileData.country][v][0];
                          setProfileData({...profileData, state: v, city: firstCity});
                        }} 
                      />
                      <ProfileSelect 
                        label="City" 
                        value={profileData.city} 
                        options={LOCATION_DATA[profileData.country]?.[profileData.state] || []}
                        icon={MapPin}
                        onChange={(v: string) => setProfileData({...profileData, city: v})} 
                      />
                    </div>
                  </div>

                  <ProfileInput 
                    label="Mobile Number" 
                    value={profileData.mobile} 
                    icon={Phone}
                    onChange={(v: string) => setProfileData({...profileData, mobile: v})} 
                  />
                </div>

                <button 
                  onClick={() => setView("main")}
                  title="Save your profile changes"
                  className="w-full mt-8 py-4 bg-white text-black rounded-2xl font-bold text-sm hover:opacity-90 transition-opacity"
                >
                  Save Changes
                </button>
              </motion.div>
            ) : view === "settings" ? (
              <motion.div
                key="settings"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="mb-8">
                  <h2 className="font-display text-2xl font-bold text-white mb-2">Settings</h2>
                  <p className="text-muted text-sm">Manage your app preferences</p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-muted ml-2">Appearance</h3>
                    <div className="bg-surface rounded-2xl border border-white/5 p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-card rounded-xl flex items-center justify-center">
                          {isDarkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                        </div>
                        <div>
                          <p className="font-bold text-sm text-white">{isDarkMode ? "Dark Mode" : "Light Mode"}</p>
                          <p className="text-muted text-[10px]">Switch to {isDarkMode ? "light" : "dark"} mode</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        title={`Switch to ${isDarkMode ? "Light" : "Dark"} Mode`}
                        className={cn(
                          "w-12 h-6 rounded-full p-1 transition-colors duration-200",
                          isDarkMode ? "bg-white" : "bg-zinc-700"
                        )}
                      >
                        <div className={cn(
                          "w-4 h-4 rounded-full transition-transform duration-200",
                          isDarkMode ? "translate-x-6 bg-black" : "translate-x-0 bg-white"
                        )} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-muted ml-2">App Settings</h3>
                    <div className="space-y-2">
                      <ProfileItem icon={FileText} label="Terms and Conditions" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-muted ml-2">Permissions</h3>
                    <div className="space-y-2">
                      <div className="bg-surface rounded-2xl border border-white/5 p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-card rounded-xl flex items-center justify-center">
                            <MapPin className="w-5 h-5" />
                          </div>
                          <p className="font-bold text-sm text-white">Location</p>
                        </div>
                        <button className="text-[10px] font-bold text-muted hover:text-white transition-colors" title="Manage Location Permissions">MANAGE</button>
                      </div>
                      <div className="bg-surface rounded-2xl border border-white/5 p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-card rounded-xl flex items-center justify-center">
                            <Bell className="w-5 h-5" />
                          </div>
                          <p className="font-bold text-sm text-white">Notifications</p>
                        </div>
                        <button className="text-[10px] font-bold text-muted hover:text-white transition-colors" title="Manage Notification Permissions">MANAGE</button>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5">
                    <button 
                      onClick={() => setView("delete-confirm")}
                      className="w-full flex items-center gap-4 p-4 text-red-400 hover:bg-red-400/5 rounded-2xl transition-colors group"
                    >
                      <div className="w-10 h-10 bg-red-400/10 rounded-xl flex items-center justify-center group-hover:bg-red-400 group-hover:text-black transition-colors">
                        <Trash2 className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-bold text-sm">Delete Account</p>
                        <p className="text-[10px] opacity-60">Permanently remove your account</p>
                      </div>
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : view === "transfer-tickets" ? (
              <motion.div
                key="transfer-tickets"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="mb-8">
                  <h2 className="font-display text-2xl font-bold text-white mb-2">Transfer Tickets</h2>
                  <p className="text-muted text-sm">Send your tickets to another account</p>
                </div>

                <div className="space-y-6">
                  <div className="bg-surface rounded-3xl border border-white/5 p-6">
                    <div className="space-y-4 mb-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-1">Your Account UID</p>
                          <p className="font-mono text-sm text-white">USR-7829-X921</p>
                        </div>
                        <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                          <Fingerprint className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
                          <p className="text-[9px] font-bold uppercase tracking-widest text-muted mb-1">Email</p>
                          <p className="text-[11px] text-white truncate">vaidiktrivedi1177@gmail.com</p>
                        </div>
                        <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
                          <p className="text-[9px] font-bold uppercase tracking-widest text-muted mb-1">Phone</p>
                          <p className="text-[11px] text-white">{profileData.mobile}</p>
                        </div>
                      </div>

                      <button 
                        onClick={() => {
                          const details = `UID: USR-7829-X921\nEmail: vaidiktrivedi1177@gmail.com\nPhone: ${profileData.mobile}`;
                          navigator.clipboard.writeText(details);
                          alert("Account details copied to clipboard!");
                        }}
                        className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-[10px] font-bold uppercase tracking-widest text-white transition-all flex items-center justify-center gap-2"
                      >
                        <Send className="w-3 h-3" />
                        Share My Details
                      </button>
                    </div>

                    <div className="h-px bg-white/5 mb-6" />

                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-muted ml-2">Recipient Account</label>
                        <input 
                          type="text" 
                          placeholder="Enter UID, Email ID, or Phone Number"
                          value={transferData.recipientIdentifier}
                          onChange={(e) => setTransferData({ ...transferData, recipientIdentifier: e.target.value })}
                          className="w-full bg-card border border-white/5 rounded-2xl py-3 px-4 text-sm text-white outline-none focus:border-white/20 transition-all"
                        />
                        <p className="text-[9px] text-muted ml-2">We'll use this to find the correct account for transfer</p>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-muted ml-2">Ticket Count</label>
                        <div className="flex items-center justify-between bg-card border border-white/5 rounded-2xl p-4">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                              <Ticket className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <p className="font-bold text-sm text-white">Tickets to Transfer</p>
                              <p className="text-muted text-[10px]">Max available: 10</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <button 
                              onClick={() => setTransferData({ ...transferData, ticketCount: Math.max(1, transferData.ticketCount - 1) })}
                              className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors text-white"
                            >
                              -
                            </button>
                            <span className="font-bold text-lg text-white w-4 text-center">{transferData.ticketCount}</span>
                            <button 
                              onClick={() => setTransferData({ ...transferData, ticketCount: Math.min(10, transferData.ticketCount + 1) })}
                              className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors text-white"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        if (!transferData.recipientIdentifier) {
                          alert("Please enter a recipient identifier (UID, Email, or Phone)");
                          return;
                        }
                        alert(`Successfully transferred ${transferData.ticketCount} tickets to ${transferData.recipientIdentifier}`);
                        setView("main");
                      }}
                      className="w-full mt-8 py-4 bg-white text-black rounded-2xl font-bold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Transfer Now
                    </button>
                  </div>

                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4 flex gap-3">
                    <AlertTriangle className="w-5 h-5 text-blue-400 shrink-0" />
                    <p className="text-[11px] text-blue-200 leading-relaxed">
                      Transferred tickets will be removed from your account immediately. This action cannot be undone.
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : view === "my-tickets" ? (
              <motion.div
                key="my-tickets"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="mb-8">
                  <h2 className="font-display text-2xl font-bold text-white mb-2">My Tickets</h2>
                  <p className="text-muted text-sm">Your confirmed event bookings</p>
                </div>

                <div className="space-y-4">
                  {bookedTickets.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                        <Ticket className="w-8 h-8 text-muted" />
                      </div>
                      <p className="text-muted font-medium">No tickets found</p>
                      <button 
                        onClick={() => setView("main")}
                        className="mt-4 text-sm font-bold text-white hover:underline"
                      >
                        Browse Events
                      </button>
                    </div>
                  ) : (
                    bookedTickets.map((item: CartItem, idx: number) => (
                      <div key={`${item.event.id}-${idx}`} className="bg-surface rounded-3xl border border-white/5 overflow-hidden group">
                        <div className="relative h-32">
                          <img src={item.event.image} alt={item.event.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                          <div className="absolute bottom-4 left-4">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-1 block">{item.event.category}</span>
                            <h3 className="font-bold text-white leading-tight">{item.event.title}</h3>
                          </div>
                        </div>
                        <div className="p-4 flex items-center justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-[10px] text-muted">
                              <Calendar className="w-3 h-3" />
                              {item.event.date}
                            </div>
                            <div className="flex items-center gap-2 text-[10px] text-muted">
                              <MapPin className="w-3 h-3" />
                              {item.event.location}
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">Quantity</p>
                            <p className="font-bold text-white text-lg">{item.quantity}</p>
                          </div>
                        </div>
                        <div className="px-4 pb-4">
                          <button 
                            onClick={() => alert("Viewing E-Ticket QR Code...")}
                            className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest text-white transition-all flex items-center justify-center gap-2"
                          >
                            <QrCode className="w-3 h-3" />
                            View E-Ticket
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            ) : view === "my-wallet" ? (
              <motion.div
                key="my-wallet"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="mb-8">
                  <h2 className="font-display text-2xl font-bold text-white mb-2">My Wallet</h2>
                  <p className="text-muted text-sm">Manage your funds and transactions</p>
                </div>

                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-[32px] p-8 border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl" />
                    <div className="relative z-10">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-2">Available Balance</p>
                      <h3 className="font-display text-4xl font-bold text-white mb-8">₹{walletBalance.toLocaleString()}</h3>
                      
                      <div className="flex gap-3">
                        <button 
                          onClick={() => {
                            const amount = prompt("Enter amount to add:");
                            if (amount && !isNaN(Number(amount))) {
                              setWalletBalance(prev => prev + Number(amount));
                              alert(`Successfully added ₹${amount} to your wallet!`);
                            }
                          }}
                          className="flex-1 py-3 bg-white text-black rounded-2xl font-bold text-xs hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                        >
                          <Plus className="w-3 h-3" />
                          Add Money
                        </button>
                        <button 
                          onClick={() => alert("Withdrawal feature coming soon!")}
                          className="flex-1 py-3 bg-white/5 text-white rounded-2xl font-bold text-xs hover:bg-white/10 transition-colors border border-white/5"
                        >
                          Withdraw
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted ml-2">Recent Transactions</h4>
                    <div className="space-y-2">
                      {[
                        { id: 1, title: "Added to Wallet", date: "28 Mar, 2026", amount: "+ ₹1,000", type: "credit" },
                        { id: 2, title: "Aditya Gadhvi Live", date: "25 Mar, 2026", amount: "- ₹1,299", type: "debit" },
                        { id: 3, title: "Movie Ticket", date: "20 Mar, 2026", amount: "- ₹450", type: "debit" },
                      ].map((tx) => (
                        <div key={tx.id} className="bg-surface rounded-2xl border border-white/5 p-4 flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className={cn(
                              "w-10 h-10 rounded-xl flex items-center justify-center",
                              tx.type === "credit" ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                            )}>
                              {tx.type === "credit" ? <Plus className="w-5 h-5" /> : <CreditCard className="w-5 h-5" />}
                            </div>
                            <div>
                              <p className="font-bold text-sm text-white">{tx.title}</p>
                              <p className="text-[10px] text-muted">{tx.date}</p>
                            </div>
                          </div>
                          <p className={cn(
                            "font-bold text-sm",
                            tx.type === "credit" ? "text-green-400" : "text-white"
                          )}>{tx.amount}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : view === "buy-history" ? (
              <motion.div
                key="buy-history"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="mb-8">
                  <h2 className="font-display text-2xl font-bold text-white mb-2">Buy History</h2>
                  <p className="text-muted text-sm">View your past ticket transactions</p>
                </div>

                <div className="space-y-4">
                  {BUY_HISTORY.map((item) => (
                    <div key={item.id} className="bg-surface rounded-3xl border border-white/5 p-5 group hover:border-white/10 transition-all">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className={cn(
                              "text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full",
                              item.category === "Movies" ? "bg-blue-500/20 text-blue-400" :
                              item.category === "Concerts" ? "bg-purple-500/20 text-purple-400" :
                              "bg-orange-500/20 text-orange-400"
                            )}>
                              {item.category}
                            </span>
                            <span className="text-[10px] text-muted font-mono">{item.date}</span>
                          </div>
                          <h3 className="font-bold text-white leading-tight">{item.title}</h3>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-white">₹{item.price}</p>
                          <p className={cn(
                            "text-[10px] font-bold uppercase tracking-widest",
                            item.status === "Bought" ? "text-green-400" : "text-red-400"
                          )}>
                            {item.status}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <button 
                          onClick={() => alert(`Re-buying ${item.title}`)}
                          className="flex-1 py-2.5 bg-white text-black rounded-xl font-bold text-xs hover:opacity-90 transition-opacity"
                        >
                          Buy Again
                        </button>
                        <button 
                          onClick={() => setView("transfer-tickets")}
                          className="flex-1 py-2.5 bg-white/5 text-white rounded-xl font-bold text-xs hover:bg-white/10 transition-colors border border-white/5"
                        >
                          Transfer Ticket
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : view === "language" ? (
              <motion.div
                key="language"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="mb-8">
                  <h2 className="font-display text-2xl font-bold text-white mb-2 uppercase tracking-tight">Choose Your Preference Language</h2>
                  <p className="text-muted text-sm">Select the language you want to use in the app</p>
                </div>

                <div className="space-y-2 pb-4">
                  {[
                    { name: "English", native: "English" },
                    { name: "Hindi", native: "हिन्दी" },
                    { name: "Gujarati", native: "ગુજરાતી" },
                    { name: "Spanish", native: "Español" },
                    { name: "French", native: "Français" },
                    { name: "German", native: "Deutsch" },
                    { name: "Japanese", native: "日本語" },
                    { name: "Korean", native: "한국어" }
                  ].map((lang) => (
                    <button 
                      key={lang.name}
                      onClick={() => {
                        setSelectedLanguage(lang.name);
                        setView("main");
                      }}
                      title={`Select ${lang.name}`}
                      className={cn(
                        "w-full flex items-center justify-between p-4 rounded-2xl border transition-all",
                        selectedLanguage === lang.name 
                          ? "bg-white border-white text-black" 
                          : "bg-surface border-white/5 text-white hover:bg-white/5"
                      )}
                    >
                      <div className="flex flex-col items-start">
                        <span className="font-bold text-sm">{lang.name}</span>
                        <span className={cn(
                          "text-[10px] uppercase tracking-widest font-bold",
                          selectedLanguage === lang.name ? "text-black/60" : "text-muted"
                        )}>{lang.native}</span>
                      </div>
                      {selectedLanguage === lang.name && <Check className="w-5 h-5" />}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="delete-confirm"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 bg-red-400/10 rounded-full flex items-center justify-center mb-6">
                  <AlertTriangle className="w-10 h-10 text-red-400" />
                </div>
                
                <h2 className="font-display text-2xl font-bold text-white mb-2">Delete Account?</h2>
                <p className="text-muted text-sm mb-8">
                  This action is permanent and cannot be undone. All your data will be lost.
                </p>

                <div className="w-full space-y-4 mb-8">
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted ml-2">Confirm Email / ID</label>
                    <input 
                      type="text" 
                      placeholder="vaidiktrivedi1177@gmail.com"
                      value={deleteConfirmData.id}
                      onChange={(e) => setDeleteConfirmData({ ...deleteConfirmData, id: e.target.value })}
                      className="w-full bg-surface border border-white/5 rounded-2xl py-3 px-4 text-sm text-white outline-none focus:border-red-400/50 transition-all"
                    />
                  </div>
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted ml-2">Password</label>
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      value={deleteConfirmData.password}
                      onChange={(e) => setDeleteConfirmData({ ...deleteConfirmData, password: e.target.value })}
                      className="w-full bg-surface border border-white/5 rounded-2xl py-3 px-4 text-sm text-white outline-none focus:border-red-400/50 transition-all"
                    />
                  </div>
                </div>

                <div className="w-full flex flex-col gap-3">
                  <button 
                    onClick={() => {
                      if (deleteConfirmData.id && deleteConfirmData.password) {
                        alert("Account successfully deleted.");
                        onClose();
                      } else {
                        alert("Please enter your ID and password to confirm.");
                      }
                    }}
                    title="Permanently delete your account"
                    className="w-full py-4 bg-red-400 text-black rounded-2xl font-bold text-sm hover:bg-red-500 transition-colors shadow-lg shadow-red-400/20"
                  >
                    Delete Permanently
                  </button>
                  <button 
                    onClick={() => setView("settings")}
                    title="Go back to settings"
                    className="w-full py-4 bg-white/5 text-white rounded-2xl font-bold text-sm hover:bg-white/10 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProfileInput = ({ label, value, onChange, icon: Icon }: any) => (
  <div className="space-y-1.5">
    <label className="text-[10px] font-bold uppercase tracking-widest text-muted ml-2">{label}</label>
    <div className="relative">
      {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />}
      <input 
        type="text" 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "w-full bg-surface border border-white/5 rounded-2xl py-3 text-sm text-white outline-none focus:border-white/20 transition-all",
          Icon ? "pl-11 pr-4" : "px-4"
        )}
      />
    </div>
  </div>
);

const ProfileSelect = ({ label, value, options, onChange, icon: Icon }: any) => (
  <div className="space-y-1.5">
    <label className="text-[10px] font-bold uppercase tracking-widest text-muted ml-2">{label}</label>
    <div className="relative">
      {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />}
      <select 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        title={`Select ${label}`}
        className={cn(
          "w-full bg-surface border border-white/5 rounded-2xl py-3 text-sm text-white outline-none focus:border-white/20 transition-all appearance-none cursor-pointer",
          Icon ? "pl-11 pr-10" : "px-4 pr-10"
        )}
      >
        {options.map((opt: string) => (
          <option key={opt} value={opt} className="bg-zinc-900 text-white">{opt}</option>
        ))}
      </select>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
        <ChevronRight className="w-4 h-4 text-muted rotate-90" />
      </div>
    </div>
  </div>
);

const ProfileItem = ({ icon: Icon, label, onClick, title }: { icon: any, label: string, onClick?: () => void, title?: string }) => (
  <button 
    onClick={onClick}
    title={title || label}
    className="w-full flex items-center justify-between p-4 bg-surface rounded-2xl border border-white/5 hover:bg-white/5 transition-all group"
  >
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-card rounded-xl flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
        <Icon className="w-5 h-5" />
      </div>
      <span className="font-bold text-sm text-white">{label}</span>
    </div>
    <ChevronRight className="w-4 h-4 text-muted group-hover:text-white transition-colors" />
  </button>
);

const CartModal = ({ items, onClose, onRemove, onSuccess }: { items: CartItem[], onClose: () => void, onRemove: (id: string) => void, onSuccess: (items: CartItem[]) => void }) => {
  const [view, setView] = useState<'cart' | 'payment' | 'upi_input' | 'success'>('cart');
  const [upiId, setUpiId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const subtotal = items.reduce((acc, item) => acc + (item.event.price * item.quantity), 0);
  const gstRate = 0.18; // 18% GST
  const gstAmount = subtotal * gstRate;
  const total = subtotal + gstAmount;

  const handleConfirmPayment = () => {
    setIsProcessing(true);
    // Simulate payment processing delay
    setTimeout(() => {
      setIsProcessing(false);
      setView('success');
      onSuccess(items);
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] flex items-center justify-end bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="w-full max-w-md h-full bg-card border-l border-white/5 p-8 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            {(view === 'payment' || view === 'upi_input') && (
              <button 
                onClick={() => setView(view === 'upi_input' ? 'payment' : 'cart')}
                className="p-2 hover:bg-white/5 rounded-full transition-colors mr-1"
                title="Back"
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
            )}
            <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center">
              {view === 'cart' ? (
                <ShoppingBag className="text-black w-5 h-5" />
              ) : view === 'success' ? (
                <Check className="text-black w-5 h-5" />
              ) : (
                <CreditCard className="text-black w-5 h-5" />
              )}
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              {view === 'cart' ? 'Shopping Bag' : view === 'success' ? 'Success' : 'Payment'}
            </h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X className="w-6 h-6 text-muted" />
          </button>
        </div>

        <AnimatePresence mode="wait">
          {view === 'cart' ? (
            <motion.div 
              key="cart-view"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              <div className="flex-1 overflow-y-auto no-scrollbar space-y-6">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-center">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                      <ShoppingBag className="w-8 h-8 text-muted" />
                    </div>
                    <p className="text-muted font-medium">Your bag is empty</p>
                    <button 
                      onClick={onClose}
                      className="mt-4 text-sm font-bold text-white hover:underline"
                    >
                      Start Exploring
                    </button>
                  </div>
                ) : (
                  items.map((item) => (
                    <div key={item.event.id} className="flex gap-4 group">
                      <div className="w-20 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                        <img src={item.event.image} alt={item.event.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-bold text-white text-sm truncate pr-2">{item.event.title}</h3>
                          <button 
                            onClick={() => onRemove(item.event.id)}
                            className="p-1 hover:bg-red-500/10 rounded-lg transition-colors group-hover:opacity-100 opacity-0"
                            title="Remove Item"
                          >
                            <Trash2 className="w-4 h-4 text-red-400" />
                          </button>
                        </div>
                        <p className="text-[10px] text-muted uppercase tracking-widest font-bold mb-2">{item.event.category}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted">Qty: {item.quantity}</span>
                            <span className="text-xs text-muted">×</span>
                            <span className="text-xs font-bold text-white">₹{item.event.price}</span>
                          </div>
                          <span className="font-bold text-white text-sm">₹{item.event.price * item.quantity}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {items.length > 0 && (
                <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">Net Price (Subtotal)</span>
                      <span className="text-white font-medium">₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">GST (18%)</span>
                      <span className="text-white font-medium">₹{gstAmount.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-end pt-2">
                    <span className="font-display text-lg font-bold text-white">Total Amount</span>
                    <span className="font-display text-2xl font-bold text-white">₹{total.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={() => setView('payment')}
                    className="w-full py-4 bg-white text-black rounded-2xl font-bold text-sm hover:opacity-90 transition-opacity mt-4 flex items-center justify-center gap-2 shadow-xl shadow-white/10"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Buy Now
                  </button>
                </div>
              )}
            </motion.div>
          ) : view === 'payment' ? (
            <motion.div 
              key="payment-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col"
            >
              <div className="mb-8 p-6 bg-surface rounded-3xl border border-white/5 text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-muted mb-2">Total Payable</p>
                <h3 className="font-display text-4xl font-bold text-white">₹{total.toFixed(2)}</h3>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted ml-2">Select Payment Method</p>
                
                <button 
                  onClick={() => alert("Opening QR Code Scanner...")}
                  className="w-full flex items-center justify-between p-4 bg-surface rounded-2xl border border-white/5 hover:bg-white/5 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-card rounded-xl flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                      <QrCode className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-sm text-white">QR Code</p>
                      <p className="text-[10px] text-muted">Scan to pay instantly</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted" />
                </button>

                <button 
                  onClick={() => setView('upi_input')}
                  className="w-full flex items-center justify-between p-4 bg-surface rounded-2xl border border-white/5 hover:bg-white/5 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-card rounded-xl flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-sm text-white">UPI ID</p>
                      <p className="text-[10px] text-muted">Pay using any UPI app</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted" />
                </button>

                <button 
                  onClick={() => alert("Enter Card Details...")}
                  className="w-full flex items-center justify-between p-4 bg-surface rounded-2xl border border-white/5 hover:bg-white/5 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-card rounded-xl flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-sm text-white">Debit/Credit Card</p>
                      <p className="text-[10px] text-muted">Visa, Mastercard, RuPay</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted" />
                </button>
              </div>

              <div className="mt-auto pt-8">
                <p className="text-[10px] text-center text-muted uppercase tracking-widest font-medium">
                  Secure encrypted payment gateway
                </p>
              </div>
            </motion.div>
          ) : view === 'upi_input' ? (
            <motion.div 
              key="upi-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col"
            >
              <div className="mb-8 p-6 bg-surface rounded-3xl border border-white/5">
                <p className="text-xs font-bold uppercase tracking-widest text-muted mb-4">Enter UPI ID</p>
                <div className="relative">
                  <input 
                    type="text" 
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="example@upi"
                    className="w-full bg-card border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-muted outline-none focus:border-white/20 transition-all"
                  />
                  <Smartphone className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                </div>
                <p className="mt-4 text-[10px] text-muted leading-relaxed">
                  A payment request will be sent to your UPI app. Please approve it to complete the transaction.
                </p>
              </div>

              <div className="mt-auto space-y-4">
                <div className="flex justify-between items-center px-2">
                  <span className="text-sm text-muted">Amount to Pay</span>
                  <span className="text-xl font-bold text-white">₹{total.toFixed(2)}</span>
                </div>
                <button 
                  onClick={handleConfirmPayment}
                  disabled={!upiId.includes('@') || isProcessing}
                  className="w-full py-4 bg-white text-black rounded-2xl font-bold text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Verifying Payment...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      Confirm & Pay
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="success-view"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center"
            >
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-green-500/20">
                <Check className="w-12 h-12 text-white" />
              </div>
              <h3 className="font-display text-3xl font-bold text-white mb-4">Payment Successful!</h3>
              <p className="text-muted mb-12 max-w-[240px]">
                Your tickets have been confirmed. You can find them in your profile under 'My Tickets'.
              </p>
              <button 
                onClick={onClose}
                className="w-full py-4 bg-white/5 border border-white/10 text-white rounded-2xl font-bold text-sm hover:bg-white/10 transition-all"
              >
                Back to Home
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [bookedTickets, setBookedTickets] = useState<CartItem[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const filteredEvents = activeCategory === "All" 
    ? EVENTS 
    : EVENTS.filter(e => e.category === activeCategory);

  const handleBook = (qty: number) => {
    if (!selectedEvent) return;
    
    setCartItems(prev => {
      const existing = prev.find(item => item.event.id === selectedEvent.id);
      if (existing) {
        return prev.map(item => 
          item.event.id === selectedEvent.id 
            ? { ...item, quantity: item.quantity + qty } 
            : item
        );
      }
      return [...prev, { event: selectedEvent, quantity: qty }];
    });

    setSelectedEvent(null);
    setToastMessage(activeCategory === "Navratri" ? "Shubh Navratri! Tickets booked successfully." : "Booking Successful! Tickets added to cart.");
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), activeCategory === "Navratri" ? 5000 : 3000);
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.event.id !== id));
  };

  const handlePaymentSuccess = (items: CartItem[]) => {
    setBookedTickets(prev => [...prev, ...items]);
    setCartItems([]);
  };

  return (
    <div className={cn(
      "min-h-screen pb-20 transition-colors duration-1000 relative overflow-hidden",
      activeCategory === "Navratri" ? "bg-[#2D0B00]" : "bg-surface",
      "text-white"
    )}>
      {/* Navratri Theme Background */}
      <AnimatePresence>
        {activeCategory === "Navratri" && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-0 pointer-events-none"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,100,0,0.15),transparent_70%)]" />
            <div className="absolute inset-0 opacity-20" style={{ 
              backgroundImage: `url("https://www.transparenttextures.com/patterns/pinstripe.png")`,
              backgroundRepeat: 'repeat'
            }} />
            
            {/* Floating Festive Elements */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: "100vh", opacity: 0 }}
                animate={{ 
                  y: "-10vh", 
                  opacity: [0, 1, 1, 0],
                  x: Math.sin(i) * 100 + "px"
                }}
                transition={{ 
                  duration: 10 + Math.random() * 10, 
                  repeat: Infinity, 
                  delay: i * 2,
                  ease: "linear"
                }}
                className="absolute text-orange-500/30 flex flex-col items-center gap-2"
                style={{ left: `${(i + 1) * 15}%` }}
              >
                <Sparkles size={24 + Math.random() * 40} />
                {i % 2 === 0 && (
                  <span className="text-[10px] font-bold uppercase tracking-widest whitespace-nowrap">Play Garba</span>
                )}
              </motion.div>
            ))}
            
            {/* Decorative Ornaments */}
            <div className="absolute top-0 left-0 right-0 h-32 flex justify-around items-start opacity-40">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="w-1 h-24 bg-gradient-to-b from-orange-500 to-transparent rounded-full" />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10">
        <Navbar 
          cartCount={cartCount} 
          onProfileClick={() => setShowProfile(true)} 
          onCartClick={() => setShowCart(true)}
        />
        
        <main className="pt-32 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <header className="mb-16">
          <AnimatePresence>
            {activeCategory === "Navratri" && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-orange-500/20 border border-orange-500/30 rounded-full text-orange-400 font-bold text-xs uppercase tracking-[0.2em]"
              >
                <Sparkles className="w-4 h-4" />
                Festive Season: Play Garba & Win!
              </motion.div>
            )}
            {(activeCategory === "All" || activeCategory === "Concerts") && (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="mb-6 inline-flex items-center gap-3 px-5 py-2.5 bg-purple-500/10 border border-purple-500/20 rounded-2xl text-purple-400 font-bold text-xs cursor-pointer hover:bg-purple-500/20 transition-all group"
                onClick={() => setSelectedEvent(EVENTS[0])}
              >
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                <span className="uppercase tracking-widest">Featured: Aditya Gadhvi Live</span>
                <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </motion.div>
            )}
          </AnimatePresence>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-8 text-white"
          >
            {activeCategory === "Navratri" ? (
              <>
                CELEBRATE <br />
                THE <span className="italic font-light opacity-60">FESTIVAL.</span>
              </>
            ) : (
              <>
                YOUR PASS <br />
                TO EVERY <span className="italic font-light opacity-60">EXPERIENCE.</span>
              </>
            )}
          </motion.h1>
          
          <div className="flex flex-wrap items-center gap-3 overflow-x-auto no-scrollbar pb-4">
            <CategoryPill 
              label="All Events" 
              icon={Ticket} 
              active={activeCategory === "All"} 
              onClick={() => setActiveCategory("All")}
            />
            <CategoryPill 
              label="Movies" 
              icon={Film} 
              active={activeCategory === "Movies"} 
              onClick={() => setActiveCategory("Movies")}
            />
            <CategoryPill 
              label="Concerts" 
              icon={Music} 
              active={activeCategory === "Concerts"} 
              onClick={() => setActiveCategory("Concerts")}
            />
            <CategoryPill 
              label="Exhibitions" 
              icon={Palette} 
              active={activeCategory === "Exhibitions"} 
              onClick={() => setActiveCategory("Exhibitions")}
            />
            <CategoryPill 
              label="Passes" 
              icon={Star} 
              active={activeCategory === "Passes"} 
              onClick={() => setActiveCategory("Passes")}
            />
            <CategoryPill 
              label="Navratri" 
              icon={Sparkles} 
              active={activeCategory === "Navratri"} 
              onClick={() => setActiveCategory("Navratri")}
            />
            
            {activeCategory === "Navratri" && (
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="ml-auto px-6 py-3 bg-orange-500 text-black font-bold rounded-2xl flex items-center gap-2 hover:bg-orange-400 transition-colors shadow-lg shadow-orange-500/20"
                onClick={() => alert("Let's Play Garba! 💃🕺")}
                title="Start the festive celebration!"
              >
                <Music className="w-4 h-4" />
                Play Garba
              </motion.button>
            )}
          </div>
        </header>

        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event) => (
              <EventCard 
                key={event.id} 
                event={event} 
                onClick={() => setSelectedEvent(event)}
              />
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* Booking Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <BookingModal 
            event={selectedEvent} 
            onClose={() => setSelectedEvent(null)}
            onBook={handleBook}
          />
        )}
      </AnimatePresence>

      {/* Profile Modal */}
      <AnimatePresence>
        {showProfile && (
          <ProfileModal 
            onClose={() => setShowProfile(false)} 
            onLogout={() => setShowProfile(false)}
            bookedTickets={bookedTickets}
          />
        )}
      </AnimatePresence>

      {/* Cart Modal */}
      <AnimatePresence>
        {showCart && (
          <CartModal 
            items={cartItems} 
            onClose={() => setShowCart(false)}
            onRemove={handleRemoveFromCart}
            onSuccess={handlePaymentSuccess}
          />
        )}
      </AnimatePresence>

      {/* Success Toast & Confetti */}
      <AnimatePresence>
        {showSuccess && (
          <>
            {activeCategory === "Navratri" && (
              <div className="fixed inset-0 z-[190] pointer-events-none">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ top: "-10%", left: `${Math.random() * 100}%`, rotate: 0 }}
                    animate={{ 
                      top: "110%", 
                      left: `${Math.random() * 100}%`,
                      rotate: 360 
                    }}
                    transition={{ duration: 2 + Math.random() * 2, ease: "linear" }}
                    className={cn(
                      "absolute w-2 h-2 rounded-full",
                      ["bg-orange-500", "bg-yellow-500", "bg-red-500"][i % 3]
                    )}
                  />
                ))}
              </div>
            )}
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.9, rotate: -5 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: 50, scale: 0.9, rotate: 5 }}
              transition={{ type: "spring", damping: 15, stiffness: 200 }}
              className={cn(
                "fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] px-8 py-4 rounded-full font-bold flex items-center gap-3 shadow-2xl transition-all duration-500 border backdrop-blur-md",
                activeCategory === "Navratri" ? "bg-orange-500/90 text-white shadow-orange-500/40 border-white/20 [text-shadow:0_1px_2px_rgba(0,0,0,0.2)]" : "bg-white/90 text-black shadow-black/20 border-transparent"
              )}
            >
              <div className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center",
                activeCategory === "Navratri" ? "bg-white/20" : "bg-green-500"
              )}>
                {activeCategory === "Navratri" ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                  </motion.div>
                ) : (
                  <Check className="w-4 h-4 text-white" />
                )}
              </div>
              <motion.span
                animate={activeCategory === "Navratri" ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 1, repeat: Infinity }}
              >
                {toastMessage}
              </motion.span>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="mt-32 border-t border-white/5 py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center">
                <Ticket className="text-black w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">PassPort</span>
            </div>
            <p className="text-muted max-w-xs text-sm leading-relaxed">
              Your premium gateway to the world's most exclusive events, movies, and exhibitions.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest mb-6 text-white">Explore</h4>
              <ul className="space-y-4 text-sm text-muted">
                <li><a href="#" className="hover:text-white transition-colors">Movies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Concerts</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Exhibitions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Passes</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Navratri</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest mb-6 text-white">Support</h4>
              <ul className="space-y-4 text-sm text-muted">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}


