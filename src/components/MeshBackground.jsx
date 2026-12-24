export default function MeshBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="animate-float-slow absolute top-1/4 -left-32 h-[28rem] w-[28rem] rounded-full bg-indigo-500/15 blur-3xl" />
      <div className="animate-float absolute top-1/2 -right-32 h-[26rem] w-[26rem] rounded-full bg-cyan-500/15 blur-3xl" />
      <div className="animate-float-slow absolute -bottom-32 left-1/3 h-[24rem] w-[24rem] rounded-full bg-violet-500/15 blur-3xl" />
    </div>
  )
}