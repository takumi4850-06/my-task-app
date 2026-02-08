"use client"; // ← ブラウザで動く機能（ボタンクリックなど）を使う時に必要

import { useState } from "react"; // Reactの「記憶」機能を使うための準備

export default function Home() {
  // text という名前で入力を記憶し、setText で中身を書き換える
  const [text, setText] = useState("");

  // ボタンを押した時の動き
  const handleAddTodo = () => {
    if (text === "") return; // 空っぽなら何もしない
    alert("追加しようとした文字: " + text); // とりあえずアラートを出す
    setText(""); // 入力欄を空にする
  };

  return (
    <main className="min-h-screen p-8 bg-slate-50 text-slate-900">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-8">My Tasks</h1>

        <div className="flex gap-2 mb-8">
          <input 
            type="text" 
            value={text} // 入力欄の文字を「記憶（text）」と連動させる
            onChange={(e) => setText(e.target.value)} // 文字を打つたびに記憶を更新
            placeholder="新しいタスクを入力..." 
            className="flex-1 p-2 border border-slate-300 rounded-md focus:outline-none"
          />
          <button 
            onClick={handleAddTodo} // クリックされたら関数を実行
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            追加
          </button>
        </div>

        {/* 一覧はまだダミー */}
        <div className="p-4 bg-white shadow-sm rounded-md border border-slate-200 text-gray-400">
          入力中の文字： {text}
        </div>
      </div>
    </main>
  );
}