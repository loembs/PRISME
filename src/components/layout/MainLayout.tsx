import { Header } from "./Header";
import { Footer } from "./Footer";
import { Toaster } from "@/components/ui/sonner";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
    return (
        <div className="w-full min-h-screen flex flex-col bg-background text-foreground">
            <Header />
            <main className="flex-1 py-4 md:py-6 lg:py-8 px-4 md:px-8 lg:px-12 max-w-7xl mx-auto w-full">
                <Outlet />
            </main>
            <Footer />
            <Toaster />
        </div>
    );
}
