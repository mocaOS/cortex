"use client";

import * as React from "react";
import { ArrowRight, Loader2, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface WaitlistFormProps {
  variant?: "default" | "inverted";
  className?: string;
}

export function WaitlistForm({
  variant = "default",
  className,
}: WaitlistFormProps) {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setMessage("You're on the list! We'll be in touch soon.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  const isInverted = variant === "inverted";

  return (
    <div className={cn("w-full max-w-md mx-auto", className)}>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          variant={isInverted ? "inverted" : "default"}
          className="flex-1"
          disabled={status === "loading" || status === "success"}
        />
        <Button
          type="submit"
          variant="secondary"
          size="lg"
          className={cn(
            "shrink-0",
            isInverted &&
              "border-background text-background hover:bg-background hover:text-foreground"
          )}
          disabled={status === "loading" || status === "success"}
        >
          {status === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
          ) : status === "success" ? (
            <>
              <Check className="h-4 w-4" strokeWidth={1.5} />
              <span>Done</span>
            </>
          ) : (
            <>
              <span>Join Waitlist</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </>
          )}
        </Button>
      </form>

      {/* Status Message */}
      {message && (
        <p
          className={cn(
            "mt-3 text-sm",
            status === "success"
              ? isInverted
                ? "text-background/70"
                : "text-accent"
              : isInverted
              ? "text-red-300"
              : "text-red-500"
          )}
        >
          {message}
        </p>
      )}
    </div>
  );
}
