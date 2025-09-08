import React, { useState, useContext, createContext, useMemo, useEffect } from 'react';


const Search = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>);
const ShoppingCart = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>);
const Plus = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>);
const Minus = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="5" y1="12" x2="19" y2="12"></line></svg>);
const Star = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>);
const Filter = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>);
const User = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>);
const Package = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>);
const CreditCard = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>);
const Check = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="20 6 9 17 4 12"></polyline></svg>);
const Phone = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>);
const Mail = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>);
const MapPin = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>);
const X = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>);

const CartContext = createContext();

const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

const products = [
    // Notebooks
    { id: 1, name: "Premium Notebook Set", price: 499, image: "https://images.unsplash.com/photo-1516414447565-b14be0adf13e?w=400&h=400&fit=crop", category: "notebooks", rating: 4.8, description: "High-quality leather-bound notebooks perfect for journaling and professional use" },
    { id: 7, name: "Art Sketchbook", price: 349, image: "https://images.unsplash.com/photo-1558227448-357121b6a380?w=400&h=400&fit=crop", category: "notebooks", rating: 4.6, description: "Heavy-weight paper sketchbook perfect for artists and designers" },
    { id: 11, name: "Spiral Notebook A4", price: 149, image: "https://images.unsplash.com/photo-1600427146523-f16387083a24?w=400&h=400&fit=crop", category: "notebooks", rating: 4.5, description: "A4 size spiral notebook with ruled pages for students and professionals" },
    { id: 15, name: "Hardcover Journal", price: 299, image: "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=400&h=400&fit=crop", category: "notebooks", rating: 4.8, description: "Premium hardcover journal with dotted pages for versatile use" },
    { id: 19, name: "Graph Paper Notebook", price: 99, image: "https://images.unsplash.com/photo-1621112417796-854924ac28a1?w=400&h=400&fit=crop", category: "notebooks", rating: 4.4, description: "Graph paper notebook ideal for mathematical calculations and drawings" },
    { id: 21, name: "Vintage Leather Journal", price: 799, image: "https://images.unsplash.com/photo-1586074299383-057226a09a5c?w=400&h=400&fit=crop", category: "notebooks", rating: 4.9, description: "Handcrafted leather journal with a rustic charm, perfect for travelers and writers." },
    { id: 22, name: "Pocket Moleskine Set (3-Pack)", price: 449, image: "https://images.unsplash.com/photo-1614926134802-912a7a452ddd?w=400&h=400&fit=crop", category: "notebooks", rating: 4.7, description: "Set of three slim, pocket-sized Moleskine notebooks for ideas on the go." },

    { id: 2, name: "Mechanical Pencil Pack", price: 249, image: "https://images.unsplash.com/photo-1599371399672-385052b61b22?w=400&h=400&fit=crop", category: "writing", rating: 4.6, description: "Professional mechanical pencils with extra lead refills for precise writing" },
    { id: 5, name: "Gel Pen Collection", price: 199, image: "https://images.unsplash.com/photo-1603354350317-6f71af7d8a63?w=400&h=400&fit=crop", category: "writing", rating: 4.7, description: "Smooth-writing gel pens in vibrant colors for all your writing needs" },
    { id: 9, name: "Highlighter Set", price: 129, image: "https://images.unsplash.com/photo-1587595499464-97216a84f32b?w=400&h=400&fit=crop", category: "writing", rating: 4.3, description: "Fluorescent highlighters in 6 different colors for studying and marking" },
    { id: 13, name: "Calligraphy Pen Set", price: 499, image: "https://images.unsplash.com/photo-1599661443831-503c7a8b3836?w=400&h=400&fit=crop", category: "writing", rating: 4.7, description: "Professional calligraphy pens with different nib sizes" },
    { id: 17, name: "Marker Pen Set", price: 229, image: "https://images.unsplash.com/photo-1563242202-33755484a4b4?w=400&h=400&fit=crop", category: "writing", rating: 4.5, description: "Permanent markers in various colors for presentations and labeling" },
    { id: 23, name: "Classic Fountain Pen", price: 999, image: "https://images.unsplash.com/photo-1626266060309-a685513755c9?w=400&h=400&fit=crop", category: "writing", rating: 4.8, description: "An elegant fountain pen for a smooth, sophisticated writing experience. Ink converter included." },
    { id: 24, name: "Fine Liner Pen Set (12 Colors)", price: 349, image: "https://images.unsplash.com/photo-1625246333195-2828b26496f0?w=400&h=400&fit=crop", category: "writing", rating: 4.6, description: "A vibrant set of 12 fine liner pens, ideal for detailed drawing, writing, and journaling." },
 
    { id: 3, name: "Colorful Sticky Notes", price: 99, image: "https://images.unsplash.com/photo-1572204423122-44243ade3a6c?w=400&h=400&fit=crop", category: "organization", rating: 4.5, description: "Bright sticky notes in multiple colors and sizes for better organization" },
    { id: 6, name: "Desktop Organizer", price: 699, image: "https://images.unsplash.com/photo-1595125992132-855b1351b5b8?w=400&h=400&fit=crop", category: "organization", rating: 4.4, description: "Multi-compartment wooden desk organizer to keep your workspace tidy" },
    { id: 10, name: "File Folders Pack", price: 299, image: "https://images.unsplash.com/photo-1528939739598-9a46452c9748?w=400&h=400&fit=crop", category: "organization", rating: 4.2, description: "Durable file folders for document organization and storage" },
    { id: 14, name: "Paper Clips & Pins", price: 79, image: "https://images.unsplash.com/photo-1596558450257-705b82f854b0?w=400&h=400&fit=crop", category: "organization", rating: 4.1, description: "Assorted paper clips and push pins for office organization" },
    { id: 18, name: "Storage Box Set", price: 599, image: "https://images.unsplash.com/photo-1616401784845-18084246a512?w=400&h=400&fit=crop", category: "organization", rating: 4.3, description: "Stackable storage boxes for organizing documents and supplies" },
    { id: 25, name: "Wooden Cable Organizer Box", price: 649, image: "https://images.unsplash.com/photo-1633511116496-515dd5a55734?w=400&h=400&fit=crop", category: "organization", rating: 4.5, description: "Stylish wooden box to hide messy cables and power strips, keeping your desk neat." },
    { id: 26, name: "Magnetic Whiteboard (A3 Size)", price: 499, image: "https://images.unsplash.com/photo-1517441361254-1a2fd6a3c631?w=400&h=400&fit=crop", category: "organization", rating: 4.4, description: "A3 size magnetic whiteboard with markers and duster for quick notes and brainstorming." },

    { id: 4, name: "Executive Planner 2025", price: 899, image: "https://images.unsplash.com/photo-1581333107579-f008d59a5a8a?w=400&h=400&fit=crop", category: "planners", rating: 4.9, description: "Complete yearly planner with goal tracking sections and monthly layouts" },
    { id: 8, name: "Bullet Journal Kit", price: 999, image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=400&h=400&fit=crop", category: "planners", rating: 4.8, description: "Complete bullet journal starter kit with accessories and templates" },
    { id: 12, name: "Weekly Planner", price: 449, image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=400&fit=crop", category: "planners", rating: 4.6, description: "Compact weekly planner with space for daily tasks and appointments" },
    { id: 16, name: "Monthly Desk Calendar", price: 249, image: "https://images.unsplash.com/photo-1633355521074-323a73693248?w=400&h=400&fit=crop", category: "planners", rating: 4.4, description: "Large monthly desk calendar with ample writing space" },
    { id: 20, name: "Digital Planner Tablet", price: 1499, image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=400&fit=crop", category: "planners", rating: 4.9, description: "Modern digital planner with stylus for tech-savvy professionals" },
    { id: 27, name: "Undated Daily Planner", price: 399, image: "https://images.unsplash.com/photo-1598793093284-3620952b1b38?w=400&h=400&fit=crop", category: "planners", rating: 4.6, description: "A flexible undated daily planner. Start any time of the year and never waste a page." },
    { id: 28, name: "Large Wall Planner 2025", price: 199, image: "https://images.unsplash.com/photo-1604928141068-a08316538539?w=400&h=400&fit=crop", category: "planners", rating: 4.5, description: "A large format 2025 wall calendar, perfect for team and family planning." }
];


const faqData = [
    { question: "What is your return policy?", answer: "We offer a 30-day return policy for all unused items in original packaging. Returns are free for defective products." },
    { question: "How long does shipping take?", answer: "Standard shipping takes 3-5 business days within India. Express shipping is available for next-day delivery." },
    { question: "Do you offer bulk discounts?", answer: "Yes, we offer bulk discounts for orders above ₹5000. Contact us for custom pricing on large orders." },
    { question: "Are your products eco-friendly?", answer: "Many of our products are made from recycled materials. Look for the eco-friendly badge on product pages." },
    { question: "Can I track my order?", answer: "Yes, you'll receive a tracking number via email once your order ships. You can track it on our website." },
    { question: "Do you accept cash on delivery?", answer: "Yes, we accept cash on delivery for orders within major Indian cities. COD charges may apply." }
];

const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const addToCart = (product) => {
        setCartItems(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const updateQuantity = (id, quantity) => {
        if (quantity <= 0) {
            setCartItems(prev => prev.filter(item => item.id !== id));
        } else {
            setCartItems(prev =>
                prev.map(item =>
                    item.id === id ? { ...item, quantity } : item
                )
            );
        }
    };

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + item.quantity, 0);
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const value = { cartItems, addToCart, updateQuantity, getCartTotal, getCartCount, clearCart, isCartOpen, setIsCartOpen };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

const LoginModal = ({ isOpen, onClose, onLogin }) => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
    const [error, setError] = useState('');

    useEffect(() => {
        if (isOpen) {
            setFormData({ name: '', email: '', phone: '' });
            setError('');
        }
    }, [isOpen]);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLogin = () => {
        if (formData.name && formData.email && formData.phone) {
            setError('');
            onLogin(formData);
            onClose();
        } else {
            setError('Please fill in all fields.');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl max-w-md w-full mx-4 relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">
                    <X className="h-6 w-6" />
                </button>
                <h2 className="text-2xl font-bold text-center mb-6">Join StationaryHub</h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Enter your full name" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                        <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Enter your email" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Enter your phone number" />
                    </div>
                </div>
                {error && <p className="text-red-500 text-sm text-center mt-4">{error}</p>}
                <button onClick={handleLogin} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 mt-6">
                    Login & Continue
                </button>
                <button onClick={onClose} className="w-full text-center text-sm text-gray-500 py-2 mt-2 hover:text-gray-700 transition-colors">
                    Skip for now
                </button>
            </div>
        </div>
    );
};

const ProductDetailModal = ({ product, isOpen, onClose }) => {
    const { addToCart } = useCart();

    if (!isOpen || !product) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 overflow-y-auto">
            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="bg-white rounded-xl max-w-2xl w-full">
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold">Product Details</h2>
                            <button onClick={onClose} className="text-gray-500 hover:text-gray-700"><X className="h-6 w-6" /></button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div><img src={product.image} alt={product.name} className="w-full h-64 object-cover rounded-lg" /></div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                                <div className="flex items-center mb-3">
                                    <Star className="h-5 w-5 text-yellow-400 fill-current mr-1" />
                                    <span className="font-medium">{product.rating}</span>
                                    <span className="text-gray-600 ml-2">(124 reviews)</span>
                                </div>
                                <p className="text-3xl font-bold text-blue-600 mb-4">₹{product.price}</p>
                                <p className="text-gray-600 mb-6">{product.description}</p>
                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between"><span className="text-gray-600">Category:</span><span className="font-medium capitalize">{product.category}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-600">Brand:</span><span className="font-medium">StationaryHub</span></div>
                                    <div className="flex justify-between"><span className="text-gray-600">Availability:</span><span className="font-medium text-green-600">In Stock</span></div>
                                </div>
                                <button onClick={() => { addToCart(product); onClose(); }} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center">
                                    <Plus className="h-5 w-5 mr-2" />Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Header = ({ user, onLogout }) => {
    const { getCartCount, setIsCartOpen } = useCart();
    return (
        <header className="bg-white shadow-lg sticky top-0 z-40">
            <div className="px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Package className="h-8 w-8 text-blue-600 mr-2" />
                        <h1 className="text-2xl font-bold text-gray-900">StationaryHub</h1>
                    </div>
                    <nav className="hidden md:flex space-x-8">
                        <a href="#home" className="text-gray-700 hover:text-blue-600 font-medium">Home</a>
                        <a href="#products" className="text-gray-700 hover:text-blue-600 font-medium">Products</a>
                        <a href="#about" className="text-gray-700 hover:text-blue-600 font-medium">About</a>
                        <a href="#contact" className="text-gray-700 hover:text-blue-600 font-medium">Contact</a>
                        <a href="#faq" className="text-gray-700 hover:text-blue-600 font-medium">FAQ</a>
                    </nav>
                    <div className="flex items-center space-x-4">
                        {user && (
                            <div className="hidden md:flex items-center space-x-2">
                                <User className="h-5 w-5 text-gray-600" />
                                <span className="text-gray-700">{user.name.split(' ')[0]}</span>
                                <button onClick={onLogout} className="text-sm text-blue-600 hover:text-blue-800">(Logout)</button>
                            </div>
                        )}
                        <button onClick={() => setIsCartOpen(true)} className="relative text-gray-700 hover:text-blue-600">
                            <ShoppingCart className="h-6 w-6" />
                            {getCartCount() > 0 && (<span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{getCartCount()}</span>)}
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

const ProductCard = ({ product, onProductClick }) => {
    const { addToCart } = useCart();
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
            <div className="relative cursor-pointer" onClick={() => onProductClick(product)}>
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                    <span className="text-sm font-medium">{product.rating}</span>
                </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-semibold text-lg text-gray-900 mb-1 cursor-pointer hover:text-blue-600" onClick={() => onProductClick(product)}>{product.name}</h3>
                <p className="text-gray-600 text-sm mb-3 flex-grow">{product.description.substring(0, 60)}...</p>
                <div className="flex items-center justify-between mt-auto">
                    <span className="text-2xl font-bold text-blue-600">₹{product.price}</span>
                    <button onClick={(e) => { e.stopPropagation(); addToCart(product); }} className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center text-sm">
                        <Plus className="h-4 w-4 mr-1" /> Add
                    </button>
                </div>
            </div>
        </div>
    );
};

const CheckoutForm = ({ onClose }) => {
    const { getCartTotal, clearCart, setIsCartOpen } = useCart();
    const [formData, setFormData] = useState({ email: '', firstName: '', lastName: '', address: '', city: '', zipCode: '', cardNumber: '', expiry: '', cvv: '' });
    const [isProcessing, setIsProcessing] = useState(false);
    const [isComplete, setIsComplete] = useState(false);
    const [error, setError] = useState('');
    
    const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async () => {
        for (const key in formData) {
            if (formData[key] === '') {
                setError('Please fill in all required fields.');
                return;
            }
        }
        setError('');
        setIsProcessing(true);
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsProcessing(false);
        setIsComplete(true);
        setTimeout(() => {
            clearCart();
            setIsCartOpen(false);
            onClose();
        }, 3000);
    };

    if (isComplete) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-60 flex items-center justify-center">
                <div className="bg-white p-8 rounded-xl text-center max-w-md mx-4">
                    <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4"><Check className="h-8 w-8 text-green-600" /></div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Complete!</h2>
                    <p className="text-gray-600">Thank you for your purchase. You'll receive a confirmation email shortly.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-60 overflow-y-auto">
            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold">Checkout</h2>
                            <button onClick={onClose} className="text-gray-500 hover:text-gray-700"><X className="h-6 w-6" /></button>
                        </div>
                        <div className="space-y-6">
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">First Name</label><input type="text" name="firstName" required value={formData.firstName} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" /></div>
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label><input type="text" name="lastName" required value={formData.lastName} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" /></div>
                                <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label><input type="email" name="email" required value={formData.email} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" /></div>
                                <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Address</label><input type="text" name="address" required value={formData.address} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" /></div>
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">City</label><input type="text" name="city" required value={formData.city} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" /></div>
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label><input type="text" name="zipCode" required value={formData.zipCode} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" /></div>
                            </div>
                            <div className="border-t pt-6">
                                <h3 className="text-lg font-semibold mb-4">Payment Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label><input type="text" name="cardNumber" required placeholder="1234 5678 9012 3456" value={formData.cardNumber} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" /></div>
                                    <div><label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label><input type="text" name="expiry" required placeholder="MM/YY" value={formData.expiry} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" /></div>
                                    <div><label className="block text-sm font-medium text-gray-700 mb-1">CVV</label><input type="text" name="cvv" required placeholder="123" value={formData.cvv} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" /></div>
                                </div>
                            </div>
                            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <div className="flex justify-between items-center text-lg font-semibold"><span>Total Amount:</span><span className="text-blue-600">₹{getCartTotal().toLocaleString()}</span></div>
                            </div>
                            <button onClick={handleSubmit} disabled={isProcessing} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center disabled:opacity-50">
                                {isProcessing ? (<><div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>Processing...</>) : (<><CreditCard className="h-5 w-5 mr-2" />Complete Purchase</>)}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ShoppingCartSideView = () => {
    const { cartItems, updateQuantity, getCartTotal, isCartOpen, setIsCartOpen } = useCart();
    const [showCheckout, setShowCheckout] = useState(false);

    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={() => setIsCartOpen(false)}>
            <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl flex flex-col" onClick={(e) => e.stopPropagation()}>
                <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-semibold">Shopping Cart</h2>
                        <button onClick={() => setIsCartOpen(false)} className="text-gray-500 hover:text-gray-700"><X className="h-6 w-6" /></button>
                    </div>
                </div>
                {cartItems.length === 0 ? (
                    <div className="flex-grow flex flex-col items-center justify-center text-center py-8">
                        <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">Your cart is empty</p>
                    </div>
                ) : (
                    <>
                        <div className="px-6 space-y-4 mb-6 flex-grow overflow-y-auto">
                            {cartItems.map(item => (
                                <div key={item.id} className="flex items-center space-x-4">
                                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                                    <div className="flex-1">
                                        <h4 className="font-medium text-sm">{item.name}</h4>
                                        <p className="text-blue-600 font-semibold">₹{item.price}</p>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:bg-gray-100 rounded"><Minus className="h-4 w-4" /></button>
                                        <span className="w-8 text-center">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-gray-100 rounded"><Plus className="h-4 w-4" /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="border-t p-6">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-lg font-semibold">Total:</span>
                                <span className="text-xl font-bold text-blue-600">₹{getCartTotal().toLocaleString()}</span>
                            </div>
                            <button onClick={() => setShowCheckout(true)} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                                Proceed to Checkout
                            </button>
                        </div>
                    </>
                )}
            </div>
            {showCheckout && <CheckoutForm onClose={() => setShowCheckout(false)} />}
        </div>
    );
};

const AboutSection = () => (<section id="about" className="py-16 bg-white"><div className="px-4 sm:px-6 lg:px-8"><div className="text-center mb-12"><h2 className="text-3xl font-bold text-gray-900 mb-4">About StationaryHub</h2><p className="text-xl text-gray-600 max-w-3xl mx-auto">Your trusted partner for premium quality stationary and office supplies across India</p></div><div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"><div><img src="https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=600&h=400&fit=crop" alt="Office workspace" className="rounded-lg shadow-lg" /></div><div><h3 className="text-2xl font-semibold text-gray-900 mb-6">Our Story</h3><p className="text-gray-600 mb-4">Founded in 2020, StationaryHub began as a small startup with a simple mission: to provide high-quality stationary products to students, professionals, and businesses across India. What started as a passion project has grown into one of India's most trusted online stationary retailers.</p><p className="text-gray-600 mb-4">We carefully curate our product selection to ensure that every item meets our standards of quality, durability, and value. From premium notebooks and writing instruments to organizational tools and planners, we have everything you need to stay productive and organized.</p><div className="mt-8 grid grid-cols-3 gap-4"><div className="text-center"><div className="text-2xl font-bold text-blue-600">50K+</div><div className="text-sm text-gray-600">Happy Customers</div></div><div className="text-center"><div className="text-2xl font-bold text-blue-600">500+</div><div className="text-sm text-gray-600">Products</div></div><div className="text-center"><div className="text-2xl font-bold text-blue-600">99%</div><div className="text-sm text-gray-600">Satisfaction Rate</div></div></div></div></div></div></section>);
const ContactSection = () => (<section id="contact" className="py-16 bg-gray-50"><div className="px-4 sm:px-6 lg:px-8"><div className="text-center mb-12"><h2 className="text-3xl font-bold text-gray-900 mb-4">Contact Us</h2><p className="text-xl text-gray-600">Get in touch with us for any queries or support</p></div><div className="grid grid-cols-1 md:grid-cols-3 gap-8"><div className="bg-white p-6 rounded-lg shadow-md text-center"><Phone className="h-12 w-12 text-blue-600 mx-auto mb-4" /><h3 className="text-xl font-semibold mb-2">Phone Support</h3><p className="text-gray-600 mb-2">Contact: Adhithya</p><p className="text-blue-600 font-semibold">+91 98765 43210</p><p className="text-sm text-gray-500 mt-2">Mon-Sat, 9AM-7PM</p></div><div className="bg-white p-6 rounded-lg shadow-md text-center"><Mail className="h-12 w-12 text-blue-600 mx-auto mb-4" /><h3 className="text-xl font-semibold mb-2">Email Support</h3><p className="text-gray-600 mb-2">Send us an email</p><p className="text-blue-600 font-semibold">support@stationaryhub.com</p><p className="text-sm text-gray-500 mt-2">24/7 Response</p></div><div className="bg-white p-6 rounded-lg shadow-md text-center"><MapPin className="h-12 w-12 text-blue-600 mx-auto mb-4" /><h3 className="text-xl font-semibold mb-2">Office Address</h3><p className="text-gray-600">StationaryHub Headquarters<br />123 Business District<br />Mumbai, Maharashtra 400001</p></div></div></div></section>);

const FAQSection = () => {
    const [openFAQ, setOpenFAQ] = useState(null);
    return (<section id="faq" className="py-16 bg-white"><div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><div className="text-center mb-12"><h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2><p className="text-xl text-gray-600">Find answers to common questions about our products and services</p></div><div className="space-y-4">{faqData.map((faq, index) => (<div key={index} className="border border-gray-200 rounded-lg"><button onClick={() => setOpenFAQ(openFAQ === index ? null : index)} className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50"><span className="font-semibold text-gray-900">{faq.question}</span><span className="text-2xl text-gray-400">{openFAQ === index ? '−' : '+'}</span></button>{openFAQ === index && (<div className="px-6 pb-4"><p className="text-gray-600">{faq.answer}</p></div>)}</div>))}</div></div></section>);
};

const HelpCenterModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;
    return (<div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"><div className="bg-white p-8 rounded-xl max-w-md w-full mx-4"><div className="text-center"><div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4"><Phone className="h-8 w-8 text-blue-600" /></div><h2 className="text-2xl font-bold text-gray-900 mb-4">Help Center</h2><p className="text-gray-600 mb-6">Need immediate assistance? Contact our support team directly.</p><div className="space-y-4"><div className="p-4 bg-gray-50 rounded-lg"><p className="font-semibold text-gray-900">Support Hotline</p><p className="text-blue-600 font-bold text-xl">+91 98765 43210</p><p className="text-sm text-gray-500">Available Mon-Sat, 9AM-7PM</p></div><div className="p-4 bg-gray-50 rounded-lg"><p className="font-semibold text-gray-900">Email Support</p><p className="text-blue-600 font-bold">support@stationaryhub.com</p><p className="text-sm text-gray-500">24/7 Response</p></div></div><button onClick={onClose} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 mt-6">Close</button></div></div></div>);
};

const StationaryStore = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortBy, setSortBy] = useState('name');
    const [user, setUser] = useState(null);
    const [showLogin, setShowLogin] = useState(true);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showProductDetail, setShowProductDetail] = useState(false);
    const [showHelpCenter, setShowHelpCenter] = useState(false);

    const categories = [ { value: 'all', label: 'All Products' }, { value: 'notebooks', label: 'Notebooks' }, { value: 'writing', label: 'Writing Tools' }, { value: 'organization', label: 'Organization' }, { value: 'planners', label: 'Planners' }];

    const filteredProducts = useMemo(() => products
        .filter(product => product.name.toLowerCase().includes(searchTerm.toLowerCase()) && (selectedCategory === 'all' || product.category === selectedCategory))
        .sort((a, b) => {
            switch (sortBy) {
                case 'price-low': return a.price - b.price;
                case 'price-high': return b.price - a.price;
                case 'rating': return b.rating - a.rating;
                default: return a.name.localeCompare(b.name);
            }
        }), [searchTerm, selectedCategory, sortBy]);
    
    const categoryLabel = categories.find(c => c.value === selectedCategory)?.label || 'Products';

    const handleLogin = (userData) => { setUser(userData); setShowLogin(false); };
    const handleLogout = () => { setUser(null); setShowLogin(true); };
    const handleProductClick = (product) => { setSelectedProduct(product); setShowProductDetail(true); };
    const handleCategoryClick = (category) => { setSelectedCategory(category); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); };

    return (
        <CartProvider>
            <div className="min-h-screen bg-gray-50 font-sans">
                <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} onLogin={handleLogin} />
                <Header user={user} onLogout={handleLogout} />
                
                <main>
                    <section id="home" className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16"><div className="px-4 sm:px-6 lg:px-8 text-center"><h1 className="text-4xl md:text-5xl font-bold mb-4">Your One-Stop Stationary Shop</h1><p className="text-xl mb-8">Premium quality office supplies, notebooks, and organizational tools across India</p><div className="max-w-md mx-auto"><div className="relative"><Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" /><input type="text" placeholder="Search products..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none" /></div></div></div></section>
                    
                    <section className="py-12 bg-white"><div className="px-4 sm:px-6 lg:px-8"><h2 className="text-2xl font-bold text-center mb-8">Shop by Category</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-6">{categories.slice(1).map((category) => (<button key={category.value} onClick={() => handleCategoryClick(category.value)} className={`p-6 bg-gradient-to-br rounded-xl transition-all duration-300 text-center group ${ selectedCategory === category.value ? 'from-blue-200 to-purple-200 ring-2 ring-blue-500' : 'from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100' }`}><div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">{category.value === 'notebooks' && '📓'}{category.value === 'writing' && '✏️'}{category.value === 'organization' && '📁'}{category.value === 'planners' && '📅'}</div><h3 className="font-semibold text-gray-800">{category.label}</h3></button>))}</div></div></section>
                    
                    <section id="products" className="py-6 bg-white shadow-sm sticky top-16 z-30"><div className="px-4 sm:px-6 lg:px-8"><div className="flex flex-wrap items-center justify-between gap-4"><div className="flex items-center space-x-4"><Filter className="h-5 w-5 text-gray-500" /><select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">{categories.map(category => (<option key={category.value} value={category.value}>{category.label}</option>))}</select></div><div className="flex items-center space-x-2"><span className="text-gray-500">Sort by:</span><select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"><option value="name">Name</option><option value="price-low">Price: Low to High</option><option value="price-high">Price: High to Low</option><option value="rating">Rating</option></select></div></div></div></section>

                    <section className="py-12">
                        <div className="px-4 sm:px-6 lg:px-8">
                            <h2 className="text-2xl font-bold text-center mb-2">Our Products</h2>
                            <p className="text-center text-gray-600 mb-8">Showing {filteredProducts.length} results for "{categoryLabel}"</p>
                            {filteredProducts.length === 0 ? 
                                (<div className="text-center py-12"><p className="text-gray-500 text-xl">No products found matching your criteria.</p></div>) : 
                                (<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">{filteredProducts.map(product => (<ProductCard key={product.id} product={product} onProductClick={handleProductClick} />))}</div>)
                            }
                        </div>
                    </section>
                    
                    <AboutSection />
                    <ContactSection />
                    <FAQSection />
                </main>
                
                <ShoppingCartSideView />
                <ProductDetailModal product={selectedProduct} isOpen={showProductDetail} onClose={() => setShowProductDetail(false)} />
                <HelpCenterModal isOpen={showHelpCenter} onClose={() => setShowHelpCenter(false)} />
                
                <footer className="bg-gray-900 text-white py-12"><div className="px-4 sm:px-6 lg:px-8"><div className="grid grid-cols-1 md:grid-cols-4 gap-8"><div><div className="flex items-center mb-4"><Package className="h-8 w-8 text-blue-400 mr-2" /><h3 className="text-xl font-bold">StationaryHub</h3></div><p className="text-gray-300">Your trusted partner for all office and school supplies across India.</p></div><div><h4 className="text-lg font-semibold mb-4">Quick Links</h4><ul className="space-y-2"><li><a href="#about" className="text-gray-300 hover:text-white">About Us</a></li><li><a href="#contact" className="text-gray-300 hover:text-white">Contact</a></li><li><a href="#" className="text-gray-300 hover:text-white">Shipping</a></li><li><a href="#" className="text-gray-300 hover:text-white">Returns</a></li></ul></div><div><h4 className="text-lg font-semibold mb-4">Categories</h4><ul className="space-y-2"><li><button onClick={() => handleCategoryClick('notebooks')} className="text-gray-300 hover:text-white text-left">Notebooks</button></li><li><button onClick={() => handleCategoryClick('writing')} className="text-gray-300 hover:text-white text-left">Writing Tools</button></li><li><button onClick={() => handleCategoryClick('organization')} className="text-gray-300 hover:text-white text-left">Organization</button></li><li><button onClick={() => handleCategoryClick('planners')} className="text-gray-300 hover:text-white text-left">Planners</button></li></ul></div><div><h4 className="text-lg font-semibold mb-4">Support</h4><ul className="space-y-2"><li><a href="#faq" className="text-gray-300 hover:text-white">FAQ</a></li><li><a href="#" className="text-gray-300 hover:text-white">Order Status</a></li><li><button onClick={() => setShowHelpCenter(true)} className="text-gray-300 hover:text-white">Help Center</button></li></ul></div></div><div className="border-t border-gray-800 mt-8 pt-8 text-center"><p className="text-gray-300">&copy; 2025 StationaryHub. All rights reserved.</p></div></div></footer>
            </div>
        </CartProvider>
    );
}

export default StationaryStore;

