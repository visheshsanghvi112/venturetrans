import SqueezeLoader from "@/src/components/ui/loading-indicator";

export default function LoadingIndicatorDemo() {
  return (
    <div className="space-y-12 p-8">
      {/* Default loader */}
      <div className="border border-border rounded-2xl overflow-hidden">
        <SqueezeLoader />
      </div>

      {/* Brand colors - Indigo & Violet */}
      <div className="border border-border rounded-2xl overflow-hidden">
        <SqueezeLoader
          size={80}
          color1="#6366f1" // indigo
          color2="#8b5cf6" // violet
          spinDuration={8}
          squeezeDuration={2.5}
        />
      </div>

      {/* Alternative - Cyan & Violet */}
      <div className="border border-border rounded-2xl overflow-hidden bg-gray-900">
        <SqueezeLoader
          size={60}
          color1="#06b6d4" // cyan
          color2="#a78bfa" // violet 400
          spinDuration={10}
          squeezeDuration={3}
          containerClassName="bg-transparent"
        />
      </div>

      {/* Small loader */}
      <div className="border border-border rounded-2xl overflow-hidden h-64">
        <SqueezeLoader
          size={40}
          color1="#6366f1"
          color2="#8b5cf6"
          spinDuration={6}
          squeezeDuration={2}
          containerClassName="bg-transparent min-h-0 h-full"
        />
      </div>
    </div>
  );
}
