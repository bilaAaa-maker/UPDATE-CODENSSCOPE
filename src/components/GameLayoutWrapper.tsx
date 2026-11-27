import { MascotProvider } from "@/lib/mascot";
import { MascotPicker } from "@/components/MascotPicker";
import { MascotChat } from "@/components/MascotChat";

export function GameLayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <MascotProvider>
      {children}
      <MascotPicker />
      <MascotChat />
    </MascotProvider>
  );
}