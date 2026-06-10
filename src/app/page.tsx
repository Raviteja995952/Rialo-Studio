import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Workflow, Activity, Boxes, Database, ShieldAlert, Zap } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white selection:bg-primary/30">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-black rounded-sm" />
            </div>
            Rialo Studio
          </div>
          <div className="flex items-center gap-4">
            <Link href="/sign-in" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
              Sign In
            </Link>
            <Link href="/dashboard">
              <Button className="bg-white text-black hover:bg-white/90 rounded-full px-6">
                Launch Studio
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-32">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-32">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800/40 via-black to-black -z-10" />
          <div className="container mx-auto px-6 text-center max-w-5xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white/80 mb-8 tracking-tight">
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              Rialo Devnet Live
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
              Build Autonomous Workflows <br className="hidden md:block" /> Powered by Rialo Devnet
            </h1>
            <p className="text-xl text-white/60 mb-12 max-w-3xl mx-auto leading-relaxed">
              Create triggers, conditions, and actions through a visual workflow engine. 
              Simulate reactive execution with institutional-grade reliability.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-full px-8 h-12 text-base w-full sm:w-auto">
                  Start Building <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-base border-white/20 hover:bg-white/5 text-white w-full sm:w-auto">
                  View Demo
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Workflow Example Section */}
        <section className="py-24 border-t border-white/10 bg-black">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">Reactive Execution Model</h2>
              <p className="text-white/60">Define your logic. Rialo handles the execution.</p>
            </div>
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
              <div className="flex-1 w-full bg-zinc-900/50 border border-white/10 p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="text-blue-400 mb-4"><Database className="w-8 h-8" /></div>
                <h3 className="font-semibold text-lg mb-2">Trigger</h3>
                <p className="text-white/60 text-sm">Treasury Balance {"<"} 100 tUSDC</p>
              </div>
              <div className="text-white/20 rotate-90 md:rotate-0"><ArrowRight className="w-8 h-8" /></div>
              <div className="flex-1 w-full bg-zinc-900/50 border border-white/10 p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="text-orange-400 mb-4"><ShieldAlert className="w-8 h-8" /></div>
                <h3 className="font-semibold text-lg mb-2">Condition Met</h3>
                <p className="text-white/60 text-sm">Evaluate State & Generate Alert</p>
              </div>
              <div className="text-white/20 rotate-90 md:rotate-0"><ArrowRight className="w-8 h-8" /></div>
              <div className="flex-1 w-full bg-zinc-900/50 border border-white/10 p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="text-green-400 mb-4"><Zap className="w-8 h-8" /></div>
                <h3 className="font-semibold text-lg mb-2">Action Executed</h3>
                <p className="text-white/60 text-sm">Execution Completed & Logged</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 border-t border-white/10">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Visual Workflow Builder", desc: "Drag and drop node interface to build complex reactive logic.", icon: Workflow },
                { title: "Automation Center", desc: "Live timeline UI tracking real-time status of all your workflows.", icon: Activity },
                { title: "Execution Explorer", desc: "Complete audit trail of every triggered event and executed action.", icon: Boxes },
                { title: "Devnet Assets", desc: "Built-in faucet with 1000 tUSDC starting balance to test logic.", icon: Database },
                { title: "Workflow Templates", desc: "Start instantly with institutional presets for treasury management.", icon: Zap },
                { title: "Reactive Engine", desc: "Simulated autonomous engine evaluating conditions periodically.", icon: ShieldAlert },
              ].map((feature, i) => (
                <div key={i} className="p-8 rounded-3xl bg-zinc-900/30 border border-white/10 hover:bg-zinc-900/50 transition-colors">
                  <feature.icon className="w-10 h-10 text-white/80 mb-6" />
                  <h3 className="text-xl font-semibold mb-3 tracking-tight">{feature.title}</h3>
                  <p className="text-white/60 leading-relaxed text-sm">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-semibold tracking-tight text-white/80">
            <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
              <div className="w-3 h-3 bg-black rounded-sm" />
            </div>
            Rialo Studio
          </div>
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} Rialo Workflow Studio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
