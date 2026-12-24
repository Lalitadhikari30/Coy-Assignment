import { AppShell } from "@/components/AppShell";
import { HeaderTabs } from "@/components/HeaderTabs";

export default function HomePage() {
  return (
    <AppShell activeTab="home">
      <HeaderTabs showTabs={false} />
      <main className="flex-1 px-5 pb-5 flex flex-col items-center justify-center text-center">
        <p className="font-body text-[14px] leading-[20px] text-muted">Home</p>
      </main>
    </AppShell>
  );
}
