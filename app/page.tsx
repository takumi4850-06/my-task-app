"use client"; // ← ブラウザで動く機能（ボタンクリックなど）を使う時に必要

import { useState } from "react"; // Reactの「記憶」機能を使うための準備

export default function Home() {
  // text という名前で入力を記憶し、setText で中身を書き換える
  const [text, setText] = useState("");

  const [todos, setTodos] = useState<string[]>([]);

  // ボタンを押した時の動き
  const handleAddTodo = () => {
    if (text === "") return; // 空っぽなら何もしない
    setTodos([...todos, text]);
    setText(""); // 入力欄を空にする
  };

  // 【追加】削除ボタンを押したときの動き
  const handleDeleteTodo = (index: number) => {
    // fileterを使って「クリックされた番号（index）以外のタスク」だけで新しいリストを作る
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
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

        {/* ここから下が「リストを画面に並べる」ための新エリア */}
        <div className="space-y-3">
          {/* todos(リスト)の中身をmapで一つずつ取り出して表示 */}
          {todos.map((todo, index) => (
            <div
              key={index} //Reactがリストを管理するための「背番号」
              className="flex justify-between items-center p-4 bg-white shadow-sm rounded-md border border-slate-200"
            >
              <span>{todo}</span>
              {/* 【追加】細工所ボタン */}
              <button
                onClick={() => handleDeleteTodo(index)} // 何番目を消すか教えてあげる
                className="text-red-500 hover:text-red-700 text-sm font-medium"
                >
                  削除
                </button>
            </div>
          ))}
        </div>

        {todos.length === 0 && (
          <p className="text-center text-slate-500 mt-10">タスクはまだありません</p>
        )}
      </div>
    </main>
  );
}