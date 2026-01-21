
import React from 'react';

const Docs: React.FC = () => {
  return (
    <div className="space-y-8 pb-10 text-gray-800">
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold mb-4 text-pink-600">প্ল্যাটফর্ম আর্কিটেকচার</h2>
        <p className="text-sm mb-4 leading-relaxed">এটি একটি সুরক্ষিত এবং মডার্ন ফিনটেক প্ল্যাটফর্ম। আমরা ক্লায়েন্ট-সাইডে React এবং স্টাইলিংয়ের জন্য Tailwind CSS ব্যবহার করেছি।</p>
        
        <h3 className="font-bold mt-6 mb-2">ডাটাবেজ স্কিমা:</h3>
        <pre className="bg-gray-900 text-pink-400 p-4 rounded-xl text-[10px] overflow-x-auto">
{`CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  phone VARCHAR(15) UNIQUE,
  password VARCHAR(255),
  balance DECIMAL(15,2) DEFAULT 0.00,
  ref_code VARCHAR(10),
  active_plan_id INT
);

CREATE TABLE transactions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  type ENUM('deposit', 'withdraw', 'income'),
  amount DECIMAL(15,2),
  status ENUM('pending', 'approved', 'rejected')
);`}
        </pre>
      </section>

      <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold mb-4 text-pink-600">লিগ্যাল ডিসক্লেইমার</h2>
        <div className="space-y-4 text-sm text-gray-600">
           <p>১. এটি একটি ডেমো মাইক্রো-ইনভেস্টমেন্ট প্ল্যাটফর্ম। কোনো বড় অংকের টাকা ইনভেস্ট করার আগে যাচাই-বাছাই করে নিন।</p>
           <p>২. ইনভেস্টমেন্ট মার্কেটে সবসময় ঝুঁকি থাকে। আপনার অতিরিক্ত টাকা (Spare Money) ছাড়া ইনভেস্ট করবেন না।</p>
           <p>৩. আমরা কোনো প্রকার পঞ্জি স্কিম বা প্রতারণামূলক কর্মকাণ্ড সমর্থন করি না। এই প্ল্যাটফর্মটি শুধুমাত্র লার্নিং এবং প্রফেশনাল আর্কিটেকচার দেখানোর জন্য তৈরি।</p>
        </div>
      </section>

      <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold mb-4 text-pink-600">সিকিউরিটি ফিচারস</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
          <li>JWT (JSON Web Token) অথেন্টিকেশন।</li>
          <li>প্রতিটি ট্রানজেকশন ম্যানুয়াল ভেরিফিকেশন সিস্টেম।</li>
          <li>একাধিক ডিভাইসে লগইন রেস্ট্রিকশন।</li>
          <li>অ্যান্টি-ফ্রড আইপি ট্র্যাকিং।</li>
        </ul>
      </section>
    </div>
  );
};

export default Docs;
