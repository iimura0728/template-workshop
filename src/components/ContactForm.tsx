"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

// 送信状態（未送信 / 送信中 / 成功 / 失敗）
type Status = "idle" | "sending" | "success" | "error";

export const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    // ページのリロードを止める
    event.preventDefault();
    setStatus("sending");

    // form_test テーブルに1件追加する
    // id と created_at はDB側で自動生成されるので送らない
    const { error } = await supabase
      .from("form_test")
      .insert({ name, email, message });

    if (error) {
      console.error(error);
      setStatus("error");
      return;
    }

    // 送信できたらフォームを空にする
    setName("");
    setEmail("");
    setMessage("");
    setStatus("success");
  };

  return (
    <section>
      <h2 className="mb-6 text-xl font-bold">お問い合わせ</h2>
      <form onSubmit={handleSubmit} className="max-w-md space-y-4">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium">
            お名前
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            メールアドレス
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="message" className="mb-1 block text-sm font-medium">
            メッセージ
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={5}
            className="w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:bg-gray-400"
        >
          {status === "sending" ? "送信中..." : "送信する"}
        </button>

        {status === "success" && (
          <p className="text-sm text-green-600">送信しました。</p>
        )}
        {status === "error" && (
          <p className="text-sm text-red-600">
            送信に失敗しました。時間をおいて試してください。
          </p>
        )}
      </form>
    </section>
  );
};
