"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import {
  Sprout,
  Globe,
  User,
  MapPin,
  Wheat,
  FlaskConical,
  ChevronRight,
  ChevronLeft,
  Check,
} from "lucide-react"
import { cn } from "@/lib/utils"

const steps = [
  { id: "welcome", title: "Welcome" },
  { id: "language", title: "Language" },
  { id: "login", title: "Account" },
  { id: "farm", title: "Farm Setup" },
  { id: "crops", title: "Crops" },
  { id: "soil", title: "Soil Data" },
]

const languages = [
  { code: "en", label: "English", flag: "EN" },
  { code: "sw", label: "Kiswahili", flag: "SW" },
  { code: "fr", label: "Francais", flag: "FR" },
  { code: "am", label: "Amharic", flag: "AM" },
]

const crops = [
  { id: "maize", name: "Maize", icon: "🌽" },
  { id: "rice", name: "Rice", icon: "🌾" },
  { id: "tomato", name: "Tomatoes", icon: "🍅" },
  { id: "beans", name: "Beans", icon: "🫘" },
  { id: "cassava", name: "Cassava", icon: "🥔" },
  { id: "coffee", name: "Coffee", icon: "☕" },
  { id: "banana", name: "Banana", icon: "🍌" },
  { id: "pepper", name: "Pepper", icon: "🌶️" },
]

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
  }),
}

export function OnboardingScreen() {
  const { completeOnboarding } = useApp()
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [selectedLang, setSelectedLang] = useState("en")
  const [selectedCrops, setSelectedCrops] = useState<string[]>([])
  const [farmName, setFarmName] = useState("")
  const [farmSize, setFarmSize] = useState("")

  const progress = ((step + 1) / steps.length) * 100

  const next = () => {
    if (step < steps.length - 1) {
      setDirection(1)
      setStep(step + 1)
    } else {
      completeOnboarding()
    }
  }

  const prev = () => {
    if (step > 0) {
      setDirection(-1)
      setStep(step - 1)
    }
  }

  const toggleCrop = (id: string) => {
    setSelectedCrops((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    )
  }

  return (
    <div className="flex min-h-svh flex-col bg-background">
      {step > 0 && (
        <div className="px-6 pt-4">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5 }}
            style={{ transformOrigin: "left" }}
          >
            <Progress value={progress} className="h-2" />
          </motion.div>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Step {step + 1} of {steps.length}
          </p>
        </div>
      )}

      <div className="flex flex-1 items-center justify-center overflow-hidden px-6">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="w-full max-w-md"
          >
            {step === 0 && (
              <div className="flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="mb-8 flex size-28 items-center justify-center rounded-full bg-primary/10"
                >
                  <Sprout className="size-14 text-primary" />
                </motion.div>
                <h1 className="font-display text-3xl font-bold text-foreground">
                  Welcome to Bugaso
                </h1>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Your smart farming companion. Manage crops, monitor soil
                  health, and boost your farm productivity.
                </p>
              </div>
            )}

            {step === 1 && (
              <div className="flex flex-col items-center">
                <Globe className="mb-4 size-10 text-primary" />
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Choose Language
                </h2>
                <p className="mb-6 mt-2 text-sm text-muted-foreground">
                  Select your preferred language
                </p>
                <div className="grid w-full grid-cols-2 gap-3">
                  {languages.map((lang) => (
                    <motion.button
                      key={lang.code}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedLang(lang.code)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-colors",
                        selectedLang === lang.code
                          ? "border-primary bg-primary/5 text-foreground"
                          : "border-border bg-card text-foreground hover:border-primary/40"
                      )}
                    >
                      <span className="flex size-10 items-center justify-center rounded-lg bg-muted text-sm font-bold text-muted-foreground">
                        {lang.flag}
                      </span>
                      <span className="font-medium">{lang.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col items-center">
                <User className="mb-4 size-10 text-primary" />
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Create Account
                </h2>
                <p className="mb-6 mt-2 text-sm text-muted-foreground">
                  Enter your details to get started
                </p>
                <div className="w-full space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-foreground">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+254 700 000 000"
                      className="h-12 text-base"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Enter your name"
                      className="h-12 text-base"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-col items-center">
                <MapPin className="mb-4 size-10 text-primary" />
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Farm Setup
                </h2>
                <p className="mb-6 mt-2 text-sm text-muted-foreground">
                  Tell us about your farm
                </p>
                <div className="w-full space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="farmName" className="text-foreground">Farm Name</Label>
                    <Input
                      id="farmName"
                      placeholder="e.g. Sunshine Farm"
                      className="h-12 text-base"
                      value={farmName}
                      onChange={(e) => setFarmName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="farmSize" className="text-foreground">Farm Size (acres)</Label>
                    <Input
                      id="farmSize"
                      type="number"
                      placeholder="e.g. 5"
                      className="h-12 text-base"
                      value={farmSize}
                      onChange={(e) => setFarmSize(e.target.value)}
                    />
                  </div>
                  <div className="rounded-xl border-2 border-dashed border-border bg-muted/50 p-8 text-center">
                    <MapPin className="mx-auto mb-2 size-8 text-muted-foreground" />
                    <p className="text-sm font-medium text-muted-foreground">
                      Tap to select farm location on map
                    </p>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="flex flex-col items-center">
                <Wheat className="mb-4 size-10 text-primary" />
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Select Crops
                </h2>
                <p className="mb-6 mt-2 text-sm text-muted-foreground">
                  Choose the crops you grow
                </p>
                <div className="grid w-full grid-cols-2 gap-3">
                  {crops.map((crop) => (
                    <motion.button
                      key={crop.id}
                      whileTap={{ scale: 0.93 }}
                      onClick={() => toggleCrop(crop.id)}
                      className={cn(
                        "relative flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-all",
                        selectedCrops.includes(crop.id)
                          ? "border-primary bg-primary/5 text-foreground"
                          : "border-border bg-card text-foreground hover:border-primary/40"
                      )}
                    >
                      <span className="text-2xl" role="img" aria-label={crop.name}>
                        {crop.icon}
                      </span>
                      <span className="font-medium">{crop.name}</span>
                      {selectedCrops.includes(crop.id) && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute right-2 top-2 flex size-5 items-center justify-center rounded-full bg-primary"
                        >
                          <Check className="size-3 text-primary-foreground" />
                        </motion.div>
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="flex flex-col items-center">
                <FlaskConical className="mb-4 size-10 text-primary" />
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Soil Data (Optional)
                </h2>
                <p className="mb-6 mt-2 text-sm text-muted-foreground">
                  Add recent soil test results if available
                </p>
                <div className="w-full space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="nitrogen" className="text-foreground">Nitrogen</Label>
                      <Input
                        id="nitrogen"
                        type="number"
                        placeholder="mg/kg"
                        className="h-12 text-base"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phosphorus" className="text-foreground">Phosphorus</Label>
                      <Input
                        id="phosphorus"
                        type="number"
                        placeholder="mg/kg"
                        className="h-12 text-base"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="potassium" className="text-foreground">Potassium</Label>
                      <Input
                        id="potassium"
                        type="number"
                        placeholder="mg/kg"
                        className="h-12 text-base"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ph" className="text-foreground">pH Level</Label>
                    <Input
                      id="ph"
                      type="number"
                      step="0.1"
                      placeholder="e.g. 6.5"
                      className="h-12 text-base"
                    />
                  </div>
                  <p className="text-center text-xs text-muted-foreground">
                    You can skip this and add soil data later
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between px-6 pb-8 pt-4">
        {step > 0 ? (
          <Button
            variant="outline"
            onClick={prev}
            className="h-12 gap-2 px-6 text-foreground"
          >
            <ChevronLeft className="size-4" />
            Back
          </Button>
        ) : (
          <div />
        )}
        <motion.div whileTap={{ scale: 0.95 }}>
          <Button
            onClick={next}
            className="h-12 gap-2 bg-primary px-8 text-primary-foreground hover:bg-primary/90"
            size="lg"
          >
            {step === steps.length - 1 ? "Get Started" : "Continue"}
            <ChevronRight className="size-4" />
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
