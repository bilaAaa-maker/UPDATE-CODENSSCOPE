import { useMascot } from "@/lib/mascot";

interface MascotBubbleProps {
  message: string;
  size?: "sm" | "md";
}

export function MascotBubble({ message, size = "md" }: MascotBubbleProps) {
  const { mascot, getMascotPoseImage } = useMascot();

  if (!mascot) return null;

  const avatarImg = getMascotPoseImage ? getMascotPoseImage("idle") : mascot.img;

  const isSmall = size === "sm";

  return (
    <div className="flex items-start gap-3">
      <div className={`relative shrink-0 overflow-hidden rounded-full border-2 border-brand-red/30 bg-ivory shadow-soft ${isSmall ? "h-12 w-12" : "h-16 w-16"}`}>
        <img
          src={avatarImg}
          alt={mascot.name}
          onError={(e) => {
            (e.target as HTMLImageElement).src = mascot.img;
          }}
          className="h-full w-full object-contain p-1"
        />
      </div>
      <div className="relative flex-1 rounded-3xl rounded-tl-none border border-border bg-card p-4 shadow-soft">
        <p className={`font-medium text-foreground ${isSmall ? "text-xs" : "text-sm"}`}>{message}</p>
      </div>
    </div>
  );
}