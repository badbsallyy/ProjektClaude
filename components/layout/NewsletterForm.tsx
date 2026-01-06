"use client";

import { Button } from "@/components/ui/moving-border";
import { Mail } from "lucide-react";
import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail("");
        setSubscribed(false);
      }, 3000);
    }
  };

  if (subscribed) {
    return (
      <div className="p-4 bg-green-100 dark:bg-green-900/30 border border-green-500 rounded-lg text-green-700 dark:text-green-400 text-sm flex items-center space-x-2">
        <Mail className="h-4 w-4" />
        <span>Erfolgreich angemeldet!</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubscribe} className="space-y-3">
      <div className="relative">
        <Button
          as="div"
          borderRadius="0.75rem"
          className="bg-transparent"
          containerClassName="w-full"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="deine@email.de"
            required
            className="w-full px-4 py-2 bg-transparent text-white placeholder-neutral-400 focus:outline-none"
          />
        </Button>
      </div>
      <button
        type="submit"
        className="w-full px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors duration-200 font-medium"
      >
        Abonnieren
      </button>
    </form>
  );
}
