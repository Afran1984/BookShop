import { motion } from 'framer-motion';
import { Link } from 'react-router'; // যদি react-router ব্যবহার করো

const ErrorPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pink-50 overflow-hidden px-4 text-center">
      
      {/* মেইন কন্টেইনার */}
      <div className="relative w-full max-w-2xl flex flex-col items-center">
        
        {/* ৪-০-৪ টেক্সট */}
        <h1 className="text-9xl font-black text-pink-200 absolute -top-20 z-0">
          404
        </h1>

        {/* ইলাস্ট্রেশন এরিয়া */}
        <div className="relative flex items-center justify-center h-64 w-full mb-8">
          
          {/* ছেলেটি (স্থির দাঁড়িয়ে আছে) */}
          <div className="text-6xl z-10">
            👦🏻
          </div>

          {/* মেয়েটি (দৌড়ে আসার অ্যানিমেশন) */}
          <motion.div 
            initial={{ x: -500, opacity: 0 }} 
            animate={{ x: 35, opacity: 1 }} 
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-6xl z-20 absolute"
          >
            🏃🏻‍♀️
          </motion.div>

          {/* ডায়ালগ বক্স / স্পিচ বাবল */}
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.3 }}
            className="absolute top-0 right-10 bg-white p-4 rounded-2xl shadow-lg border-2 border-pink-300 z-30"
          >
            <p className="text-lg font-bold text-pink-600">
              "এই পেজটা নাই জানু! ❤️"
            </p>
            {/* ট্রায়াঙ্গেল পার্ট অফ স্পিচ বাবল */}
            <div className="absolute -bottom-2 left-5 w-4 h-4 bg-white border-b-2 border-r-2 border-pink-300 transform rotate-45"></div>
          </motion.div>
        </div>

        {/* মেসেজ ও বাটন */}
        <div className="z-10 mt-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            ওপ্স! ভুল দরজায় নক করেছো
          </h2>
          <p className="text-gray-600 mb-6">
            তুমি যে পেজটি খুঁজছো তা এখন অন্য কোথাও ঘুরতে গেছে।
          </p>
          
          <Link to="/">
            <button className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg">
              হোম পেজে ফিরে যাও
            </button>
          </Link>
        </div>

      </div>

      {/* ব্যাকগ্রাউন্ড হার্ট অ্যানিমেশন (অপশনাল) */}
      <motion.div 
        animate={{ y: [0, -20, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="absolute bottom-10 left-10 text-4xl opacity-20"
      >
        ❤️
      </motion.div>
      <motion.div 
        animate={{ y: [0, -30, 0], opacity: [0.3, 0.8, 0.3] }}
        transition={{ repeat: Infinity, duration: 4, delay: 1 }}
        className="absolute top-20 right-20 text-4xl opacity-20"
      >
        💖
      </motion.div>
    </div>
  );
};

export default ErrorPage;