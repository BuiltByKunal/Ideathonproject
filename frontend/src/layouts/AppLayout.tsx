import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AppLayout({
  language,
  setLanguage
}: {
  language: "en" | "hi";
  setLanguage: (v: "en" | "hi") => void;
}) {
  return (
    <div className="min-h-screen bg-mist">
      <Navbar language={language} setLanguage={setLanguage} />
      <main className="container-gov py-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
