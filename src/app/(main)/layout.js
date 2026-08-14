import Navigation from "@/app/components/Navigation";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-full flex flex-col">
      <Navigation />
      <main className="flex-grow pt-20">
        {children}
      </main>
    </div>
  );
}