import { createContext, useContext, useMemo, useState } from "react";

type Toast = { id: string; message: string; type: "success" | "error" | "info" };

interface ToastCtx {
  push: (message: string, type?: Toast["type"]) => void;
}

const Ctx = createContext<ToastCtx>({ push: () => undefined });

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const push = (message: string, type: Toast["type"] = "info") => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((old) => [...old, { id, message, type }]);
    setTimeout(() => {
      setToasts((old) => old.filter((t) => t.id !== id));
    }, 3000);
  };

  const value = useMemo(() => ({ push }), []);

  return (
    <Ctx.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-50 flex w-80 flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`rounded-xl px-4 py-3 text-sm text-white shadow-gov ${
              t.type === "success" ? "bg-jade" : t.type === "error" ? "bg-red-600" : "bg-ink"
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export function useToast() {
  return useContext(Ctx);
}
