"use client"

import Image from "next/image"
import { useEffect, useMemo, useRef, useState } from "react"
import gsap from "gsap"
import { ArrowUpRight, AudioLines, ChevronLeft, ChevronRight, Lightbulb, Moon, Play, Sun, Thermometer, Volume2, Waves } from "lucide-react"

type Room = "living" | "suite"
type Scene = "daylight" | "evening" | "cinema" | "night"

const rooms = {
  living: {
    name: "The Living Room",
    subtitle: "A considered atmosphere for every gathering.",
    image: "/images/Luxurious%20Living%20Room%20with%20Skyline%20Views.png",
  },
  suite: {
    name: "The Private Suite",
    subtitle: "A quieter rhythm, shaped around you.",
    image: "/images/Modern%20Luxury%20Bedroom%20with%20City%20Views.png",
  },
}

const scenes: { id: Scene; name: string; note: string; icon: typeof Sun; brightness: number; kelvin: number; curtain: number; temperature: number }[] = [
  { id: "daylight", name: "Daylight", note: "Bright, clear and open", icon: Sun, brightness: 92, kelvin: 5000, curtain: 100, temperature: 23 },
  { id: "evening", name: "Evening", note: "Warm light, softer edges", icon: Waves, brightness: 58, kelvin: 3000, curtain: 55, temperature: 22 },
  { id: "cinema", name: "Cinema", note: "The room falls away", icon: Play, brightness: 12, kelvin: 2700, curtain: 0, temperature: 21 },
  { id: "night", name: "Night", note: "A gentle, restful glow", icon: Moon, brightness: 18, kelvin: 2400, curtain: 0, temperature: 22 },
]

export function ExperienceDemo() {
  const [room, setRoom] = useState<Room>("living")
  const [scene, setScene] = useState<Scene>("daylight")
  const [brightness, setBrightness] = useState(92)
  const [kelvin, setKelvin] = useState(5000)
  const [curtain, setCurtain] = useState(100)
  const [temperature, setTemperature] = useState(23)
  const [audio, setAudio] = useState(false)
  const [volume, setVolume] = useState(28)
  const [live, setLive] = useState({ brightness: 92, kelvin: 5000, curtain: 100, temperature: 23 })
  const liveRef = useRef({ brightness: 92, kelvin: 5000, curtain: 100, temperature: 23 })

  // Every physical-feeling change is interpolated over four seconds. New input
  // smoothly retargets an in-flight transition from its current live value.
  useEffect(() => {
    const tween = gsap.to(liveRef.current, {
      brightness,
      kelvin,
      curtain,
      temperature,
      duration: 4,
      ease: "power2.inOut",
      onUpdate: () => setLive({ ...liveRef.current }),
    })
    return () => tween.kill()
  }, [brightness, kelvin, curtain, temperature])

  const activeRoom = rooms[room]
  const activeScene = useMemo(() => scenes.find((item) => item.id === scene) ?? scenes[0], [scene])
  const warmth = Math.max(0, Math.min(1, (5000 - live.kelvin) / 3000))
  const dimming = (100 - live.brightness) / 100
  const curtainClosed = (100 - live.curtain) / 100

  const chooseScene = (id: Scene) => {
    const preset = scenes.find((item) => item.id === id)
    if (!preset) return
    setScene(id)
    setBrightness(preset.brightness)
    setKelvin(preset.kelvin)
    setCurtain(preset.curtain)
    setTemperature(preset.temperature)
  }

  const changeRoom = (next: Room) => {
    setRoom(next)
    chooseScene("daylight")
  }

  return (
    <section id="experience" className="relative overflow-hidden bg-[#11110f] px-5 py-24 text-[#f4f0e8] sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-10 flex flex-col justify-between gap-8 lg:mb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-5 text-[10px] uppercase tracking-[0.34em] text-[#c7a878]">The art of intelligent living</p>
            <h2 className="font-serif text-4xl font-light leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-6xl">One home.<br />A thousand atmospheres.</h2>
          </div>
          <div className="max-w-sm">
            <p className="text-sm leading-7 text-white/55">Explore how light, climate, shading and sound come together to shape the feeling of a space. Choose a room, then set the mood.</p>
            <p className="mt-4 text-[9px] uppercase tracking-[0.2em] text-white/35">Interactive concept · Simulated controls</p>
          </div>
        </div>

        <div className="relative isolate min-h-[680px] overflow-hidden border border-white/10 bg-[#24221f] sm:min-h-[760px]">
          <div className="absolute inset-0">
            <Image key={activeRoom.image} src={activeRoom.image} alt={activeRoom.name} fill priority={false} sizes="(max-width: 768px) 100vw, 1500px" className="object-cover" style={{ filter: `brightness(${0.1 + (live.brightness / 100) * 0.9}) saturate(${0.68 + (live.brightness / 100) * 0.32})` }} />
            <div className="absolute inset-0 pointer-events-none" style={{ background: `linear-gradient(115deg, rgba(10,9,8,${0.12 + dimming * 0.66}) 0%, rgba(10,9,8,${0.02 + dimming * 0.3}) 58%, rgba(10,9,8,${0.08 + dimming * 0.52}) 100%)` }} />
            <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(255,190,112,${warmth * 0.38}) 0%, transparent 68%), linear-gradient(90deg, rgba(12,10,8,${curtainClosed * 0.35}) 0%, transparent 18%, transparent 82%, rgba(12,10,8,${curtainClosed * 0.35}) 100%)` }} />
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-[2] w-1/2 overflow-hidden" style={{ transform: `translateX(-${live.curtain}%)` }}>
              <div className="absolute inset-0 origin-left shadow-[18px_0_35px_rgba(0,0,0,0.35)]" style={{ background: "repeating-linear-gradient(90deg, #302b25 0px, #51483c 12px, #786b59 23px, #4a4238 34px, #2b2722 46px)", clipPath: "polygon(0 0, 100% 0, 94% 100%, 0 100%)" }} />
              <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/35 to-transparent" />
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-[2] w-1/2 overflow-hidden" style={{ transform: `translateX(${live.curtain}%)` }}>
              <div className="absolute inset-0 shadow-[-18px_0_35px_rgba(0,0,0,0.35)]" style={{ background: "repeating-linear-gradient(90deg, #302b25 0px, #51483c 12px, #786b59 23px, #4a4238 34px, #2b2722 46px)", clipPath: "polygon(6% 0, 100% 0, 100% 100%, 0 100%)" }} />
              <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/35 to-transparent" />
            </div>
          </div>

          <div className="relative z-10 flex min-h-[680px] flex-col justify-between p-6 sm:min-h-[760px] sm:p-10 lg:p-14">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div>
                <p className="text-[9px] uppercase tracking-[0.28em] text-white/60">A residence, reimagined</p>
                <h3 className="mt-3 font-serif text-3xl font-light sm:text-4xl">{activeRoom.name}</h3>
                <p className="mt-2 text-xs text-white/65">{activeRoom.subtitle}</p>
              </div>
              <div className="flex items-center gap-1 border border-white/20 bg-black/20 p-1 backdrop-blur-md">
                <button onClick={() => changeRoom("living")} className={`px-4 py-2 text-[10px] uppercase tracking-[0.15em] transition ${room === "living" ? "bg-[#e9dfcf] text-[#171512]" : "text-white/70 hover:text-white"}`}>Living</button>
                <button onClick={() => changeRoom("suite")} className={`px-4 py-2 text-[10px] uppercase tracking-[0.15em] transition ${room === "suite" ? "bg-[#e9dfcf] text-[#171512]" : "text-white/70 hover:text-white"}`}>Suite</button>
              </div>
            </div>

            <div className="mt-20 grid gap-3 lg:grid-cols-[1fr_340px] lg:items-end">
              <div className="max-w-xl">
                <p className="text-[9px] uppercase tracking-[0.28em] text-[#e5c79e]">Now experiencing</p>
                <h4 className="mt-3 font-serif text-4xl font-light sm:text-5xl">{activeScene.name}</h4>
                <p className="mt-3 max-w-sm text-sm text-white/65">{activeScene.note}. A single selection coordinates the atmosphere across the room.</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {scenes.map((item) => {
                    const Icon = item.icon
                    return <button key={item.id} onClick={() => chooseScene(item.id)} aria-pressed={scene === item.id} className={`flex items-center gap-2 border px-4 py-3 text-[10px] uppercase tracking-[0.13em] backdrop-blur-md transition-all ${scene === item.id ? "border-[#e8d2b2] bg-[#e8d2b2] text-[#171512]" : "border-white/25 bg-black/20 text-white/80 hover:border-white/60 hover:bg-black/35"}`}><Icon className="h-3.5 w-3.5" />{item.name}</button>
                  })}
                </div>
              </div>

              <div className="border border-white/15 bg-[#171613]/80 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-[9px] uppercase tracking-[0.22em] text-[#d8bc96]">Atmosphere settings</p>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b7c69b]" />
                </div>
                <div className="space-y-5">
                  <div>
                    <div className="mb-2 flex items-center justify-between text-xs"><span className="flex items-center gap-2 text-white/75"><Lightbulb className="h-3.5 w-3.5" /> Light intensity</span><span className="tabular-nums text-white">{Math.round(live.brightness)}%</span></div>
                    <input aria-label="Light intensity" type="range" min="0" max="100" value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="w-full accent-[#d9bd96]" />
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between text-xs"><span className="text-white/75">Colour temperature</span><span className="tabular-nums text-white">{Math.round(live.kelvin)}K</span></div>
                    <input aria-label="Colour temperature" type="range" min="2200" max="6500" step="100" value={kelvin} onChange={(e) => setKelvin(Number(e.target.value))} className="w-full accent-[#d9bd96]" />
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between text-xs"><span className="text-white/75">Window shading</span><span className="tabular-nums text-white">{Math.round(live.curtain)}% open</span></div>
                    <input aria-label="Window shading" type="range" min="0" max="100" value={curtain} onChange={(e) => setCurtain(Number(e.target.value))} className="w-full accent-[#d9bd96]" />
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <div className="mb-2 flex items-center justify-between text-xs"><span className="flex items-center gap-2 text-white/75"><Thermometer className="h-3.5 w-3.5" /> Climate</span><span className="tabular-nums text-white">{live.temperature.toFixed(1)}°C</span></div>
                    <input aria-label="Climate temperature" type="range" min="18" max="28" value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} className="w-full accent-[#d9bd96]" />
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="flex items-center gap-2 text-xs text-white/75"><AudioLines className="h-3.5 w-3.5" /> Ambient audio</span>
                    <button onClick={() => setAudio(!audio)} aria-pressed={audio} className={`relative h-5 w-10 rounded-full transition ${audio ? "bg-[#c9aa7e]" : "bg-white/20"}`}><span className={`absolute top-0.5 h-4 w-4 rounded-full bg-[#171512] transition-all ${audio ? "left-[22px]" : "left-0.5"}`} /></button>
                  </div>
                  {audio && <div className="flex items-center gap-3 text-white/70"><Volume2 className="h-3.5 w-3.5" /><input aria-label="Audio volume" type="range" min="0" max="100" value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-full accent-[#d9bd96]" /><span className="w-7 text-right text-[10px] tabular-nums">{volume}%</span></div>}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-3 text-[9px] uppercase tracking-[0.2em] text-white/35 sm:flex-row sm:items-center">
          <span>Supreme Domotics · Thoughtfully integrated living</span>
          <span>Every detail, working in harmony</span>
        </div>
      </div>
    </section>
  )
}
