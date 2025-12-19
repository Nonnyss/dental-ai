"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Check,
  ChevronDown,
  ImagePlus,
  Info,
  Loader2,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
  X,
  Zap,
  ClipboardList,
} from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

type ViewType =
  | "occlusal_upper"
  | "occlusal_lower"
  | "frontal_closed"
  | "frontal_upper"
  | "frontal_lower"
  | "buccal_left"
  | "buccal_right"
  | "buccal_upper"
  | "buccal_lower"
  | "buccal_center"
  | "lingual_left"
  | "lingual_center"
  | "lingual_right"
  | "oblique_left"
  | "oblique_right"
  | "chin_angle"

interface UploadedFile {
  file: File
  preview: string
}

interface MockResultView {
  view: string
  label: string
  status: "pass" | "fail"
  confidence: number
}

interface MockResult {
  overall: "pass" | "fail"
  views: Array<MockResultView>
}

interface ExampleImage {
  id: string
  label: string
  description: string
}

interface UploadCategory {
  title: string
  subtitle: string
  icon: string
  description: string
  exampleImages: ExampleImage[]
  views: { id: ViewType; label: string; hint: string }[]
}

const mockResult: MockResult = {
  overall: "pass",
  views: [
    { view: "occlusal_upper", label: "Occlusal - Upper", status: "pass", confidence: 0.92 },
    { view: "frontal_closed", label: "Frontal - Closed", status: "fail", confidence: 0.61 },
    { view: "buccal_side", label: "Buccal - Side", status: "pass", confidence: 0.87 },
    { view: "lingual_center", label: "Lingual - Center", status: "pass", confidence: 0.78 },
    { view: "oblique_left", label: "Oblique - Left", status: "pass", confidence: 0.85 },
    { view: "chin_angle", label: "Chin Angle", status: "pass", confidence: 0.9 },
  ],
}

const initialUploads: Record<ViewType, UploadedFile | null> = {
  occlusal_upper: null,
  occlusal_lower: null,
  frontal_closed: null,
  frontal_upper: null,
  frontal_lower: null,
  buccal_left: null,
  buccal_right: null,
  buccal_upper: null,
  buccal_lower: null,
  buccal_center: null,
  lingual_left: null,
  lingual_center: null,
  lingual_right: null,
  oblique_left: null,
  oblique_right: null,
  chin_angle: null,
}

const uploadCategories: UploadCategory[] = [
  {
    title: "Occlusal View",
    subtitle: "Top/bottom perspective of teeth",
    icon: "",
    description:
      "Capture the biting surface of teeth from directly above (upper arch) or below (lower arch). Ensure the entire arch is visible with proper lighting.",
    exampleImages: [
      { id: "occlusal_upper_ex", label: "Upper Arch Example", description: "View from above showing upper teeth" },
      { id: "occlusal_lower_ex", label: "Lower Arch Example", description: "View from below showing lower teeth" },
    ],
    views: [
      { id: "occlusal_upper" as ViewType, label: "Upper", hint: "View from above" },
      { id: "occlusal_lower" as ViewType, label: "Lower", hint: "View from below" },
    ],
  },
  {
    title: "Frontal View",
    subtitle: "Front-facing dental images",
    icon: "",
    description:
      "Capture front-facing images of the teeth. Include closed bite position and separate views of upper and lower incisal planes.",
    exampleImages: [
      { id: "frontal_closed_ex", label: "Closed Bite", description: "Teeth together, front view" },
      { id: "frontal_upper_ex", label: "Upper Incisal", description: "Upper teeth from front" },
      { id: "frontal_lower_ex", label: "Lower Incisal", description: "Lower teeth from front" },
    ],
    views: [
      { id: "frontal_closed" as ViewType, label: "Closed", hint: "Teeth together" },
      { id: "frontal_upper" as ViewType, label: "Upper Plane", hint: "Upper incisal" },
      { id: "frontal_lower" as ViewType, label: "Lower Plane", hint: "Lower incisal" },
    ],
  },
  {
    title: "Buccal View",
    subtitle: "Side perspective images",
    icon: "",
    description:
      "Capture side views of the teeth including left and right profiles, and separated upper/lower views. These show the relationship between opposing teeth.",
    exampleImages: [
      { id: "buccal_left_ex", label: "Left Side", description: "Left profile view" },
      { id: "buccal_right_ex", label: "Right Side", description: "Right profile view" },
      { id: "buccal_center_ex", label: "Center View", description: "Center buccal view" },
      { id: "buccal_upper_ex", label: "Upper Separated", description: "Upper arch side view" },
      { id: "buccal_lower_ex", label: "Lower Separated", description: "Lower arch side view" },
    ],
    views: [
      { id: "buccal_left" as ViewType, label: "Left Side", hint: "Left profile" },
      { id: "buccal_right" as ViewType, label: "Right Side", hint: "Right profile" },
      { id: "buccal_center" as ViewType, label: "Center", hint: "Center view" },
      { id: "buccal_upper" as ViewType, label: "Upper Sep.", hint: "Separated upper" },
      { id: "buccal_lower" as ViewType, label: "Lower Sep.", hint: "Separated lower" },
    ],
  },
  {
    title: "Lingual View",
    subtitle: "Posterior cast images",
    icon: "",
    description:
      "Capture the lingual (tongue-side) surfaces of the teeth. Include left, center, and right posterior views.",
    exampleImages: [
      { id: "lingual_left_ex", label: "Left Posterior", description: "Left lingual view" },
      { id: "lingual_center_ex", label: "Center Posterior", description: "Center lingual view" },
      { id: "lingual_right_ex", label: "Right Posterior", description: "Right lingual view" },
    ],
    views: [
      { id: "lingual_left" as ViewType, label: "Left", hint: "Left posterior" },
      { id: "lingual_center" as ViewType, label: "Center", hint: "Center posterior" },
      { id: "lingual_right" as ViewType, label: "Right", hint: "Right posterior" },
    ],
  },
  {
    title: "Oblique View",
    subtitle: "Angled alignment images",
    icon: "",
    description:
      "Capture angled views showing the alignment between upper and lower teeth from left and right oblique angles.",
    exampleImages: [
      { id: "oblique_left_ex", label: "Left Oblique", description: "Left angled view" },
      { id: "oblique_right_ex", label: "Right Oblique", description: "Right angled view" },
    ],
    views: [
      { id: "oblique_left" as ViewType, label: "Left Angle", hint: "Left oblique" },
      { id: "oblique_right" as ViewType, label: "Right Angle", hint: "Right oblique" },
    ],
  },
  {
    title: "Chin Angle",
    subtitle: "Overjet/overbite assessment",
    icon: "",
    description:
      "Capture from below the chin to assess the overjet and overbite relationship between upper and lower anterior teeth.",
    exampleImages: [{ id: "chin_angle_ex", label: "Chin View", description: "View from below chin" }],
    views: [{ id: "chin_angle" as ViewType, label: "Chin View", hint: "Underside angle" }],
  },
]

export default function DentalAIPage() {
  const [uploads, setUploads] = useState<Record<ViewType, UploadedFile | null>>(initialUploads)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<MockResult | null>(null)
  const [openCategories, setOpenCategories] = useState<string[]>(["Occlusal View"])

  const uploadCount = Object.values(uploads).filter(Boolean).length
  const totalSlots = Object.keys(uploads).length

  const handleFileSelect = (viewType: ViewType, file: File) => {
    const preview = URL.createObjectURL(file)
    setUploads((prev) => ({ ...prev, [viewType]: { file, preview } }))
    setResult(null)
  }

  const handleDrop = (e: React.DragEvent, viewType: ViewType) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      handleFileSelect(viewType, file)
    }
  }

  const handleAnalyze = async () => {
    if (uploadCount === 0) return
    setIsAnalyzing(true)
    await new Promise((resolve) => setTimeout(resolve, 2500))

    const uploadedViewIds = Object.entries(uploads)
      .filter(([_, upload]) => upload !== null)
      .map(([viewId]) => viewId)

    const filteredViews = mockResult.views.filter((view) => uploadedViewIds.includes(view.view))

    setResult({ ...mockResult, views: filteredViews })
    setIsAnalyzing(false)

    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth" })
    }, 100)
  }

  const handleReset = () => {
    setUploads(initialUploads)
    setResult(null)
    document.getElementById("upload")?.scrollIntoView({ behavior: "smooth" })
  }

  const toggleCategory = (title: string) => {
    setOpenCategories((prev) => (prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]))
  }

  const getCategoryUploadCount = (views: { id: ViewType }[]) => {
    return views.filter((v) => uploads[v.id] !== null).length
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="text-lg font-semibold text-foreground">Dental AI</span>
          </div>
          <div className="flex items-center gap-3">
            {uploadCount > 0 && (
              <Badge variant="secondary" className="font-medium">
                {uploadCount} / {totalSlots} images
              </Badge>
            )}
            <Link href="/teacher-log">
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <ClipboardList className="h-4 w-4" />
                <span className="hidden sm:inline">Teacher Log</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-5xl px-4 py-12 lg:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/10">
              <Zap className="mr-1 h-3 w-3" /> AI-Powered Analysis
            </Badge>
            <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground lg:text-4xl text-balance">
              Professional Dental Evaluation
            </h1>
            <p className="text-muted-foreground leading-relaxed text-pretty">
              Upload dental cast images for instant AI-powered quality assessment. Get detailed confidence scores and
              pass/fail results.
            </p>
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section id="upload" className="py-8 lg:py-12">
        <div className="mx-auto max-w-5xl px-4">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-foreground">Upload Images</h2>
              <p className="text-sm text-muted-foreground">Expand categories and add images for analysis</p>
            </div>
            {uploadCount > 0 && (
              <Button variant="ghost" size="sm" onClick={handleReset}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset All
              </Button>
            )}
          </div>

          <div className="space-y-3">
            {uploadCategories.map((category) => {
              const categoryCount = getCategoryUploadCount(category.views)
              const isOpen = openCategories.includes(category.title)

              return (
                <Collapsible key={category.title} open={isOpen} onOpenChange={() => toggleCategory(category.title)}>
                  <Card className="overflow-hidden">
                    <div className="flex items-center">
                      <CollapsibleTrigger asChild>
                        <button className="flex flex-1 items-center justify-between p-4 text-left transition-colors hover:bg-muted/50">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{category.icon}</span>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">{category.title}</span>
                                {categoryCount > 0 && (
                                  <Badge variant="secondary" className="text-xs">
                                    {categoryCount}/{category.views.length}
                                  </Badge>
                                )}
                              </div>
                              <span className="text-sm text-muted-foreground">{category.subtitle}</span>
                            </div>
                          </div>
                          <ChevronDown
                            className={cn("h-5 w-5 text-muted-foreground transition-transform", isOpen && "rotate-180")}
                          />
                        </button>
                      </CollapsibleTrigger>
                      <InfoModal category={category} />
                    </div>

                    <CollapsibleContent>
                      <div className="border-t border-border bg-muted/30 p-4">
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          {category.views.map((view) => (
                            <UploadSlot
                              key={view.id}
                              view={view}
                              upload={uploads[view.id]}
                              onFileSelect={(file) => handleFileSelect(view.id, file)}
                              onDrop={(e) => handleDrop(e, view.id)}
                              onRemove={() => setUploads((prev) => ({ ...prev, [view.id]: null }))}
                            />
                          ))}
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Card>
                </Collapsible>
              )
            })}
          </div>

          {/* Analyze Button */}
          <div className="mt-8 flex flex-col items-center gap-4">
            <Button
              onClick={handleAnalyze}
              disabled={uploadCount === 0 || isAnalyzing}
              size="lg"
              className="min-w-[200px]"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Analyze Images
                </>
              )}
            </Button>
            {uploadCount === 0 && (
              <p className="text-sm text-muted-foreground">Upload at least one image to begin analysis</p>
            )}
          </div>
        </div>
      </section>

      {/* Results Section */}
      {result && (
        <section id="results" className="border-t border-border bg-card py-8 lg:py-12">
          <div className="mx-auto max-w-5xl px-4">
            <div className="mb-8 text-center">
              <h2 className="mb-4 text-2xl font-semibold text-foreground">Analysis Results</h2>
              <div
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium",
                  result.overall === "pass" ? "bg-green-500/10 text-green-600" : "bg-destructive/10 text-destructive",
                )}
              >
                {result.overall === "pass" ? (
                  <>
                    <Check className="h-5 w-5" />
                    Overall: Passed
                  </>
                ) : (
                  <>
                    <X className="h-5 w-5" />
                    Overall: Needs Review
                  </>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {result.views.map((view, index) => (
                <Card key={index} className="p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-medium text-foreground">{view.label}</span>
                    <Badge
                      variant={view.status === "pass" ? "default" : "destructive"}
                      className={cn(view.status === "pass" && "bg-green-500 text-white hover:bg-green-500/90")}
                    >
                      {view.status === "pass" ? "Pass" : "Fail"}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Confidence</span>
                      <span className="font-medium text-foreground">{Math.round(view.confidence * 100)}%</span>
                    </div>
                    <Progress value={view.confidence * 100} className="h-2" />
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-8 flex justify-center gap-3">
              <Button variant="outline" onClick={handleReset}>
                <RotateCcw className="mr-2 h-4 w-4" />
                New Analysis
              </Button>
              <Button>
                <Upload className="mr-2 h-4 w-4" />
                Export Report
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

interface InfoModalProps {
  category: UploadCategory
}

function InfoModal({ category }: InfoModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          className="mr-4 flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
          onClick={(e) => e.stopPropagation()}
        >
          <Info className="h-5 w-5" />
          <span className="sr-only">View example images for {category.title}</span>
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-xl">{category.icon}</span>
            {category.title} - Example Images
          </DialogTitle>
          <DialogDescription>{category.description}</DialogDescription>
        </DialogHeader>
        <div className="mt-4">
          <p className="mb-4 text-sm text-muted-foreground">
            Below are example images showing the correct positioning and angle for each view in this category:
          </p>
          <div
            className={cn(
              "grid gap-4",
              category.exampleImages.length === 1
                ? "grid-cols-1"
                : category.exampleImages.length === 2
                  ? "grid-cols-2"
                  : category.exampleImages.length <= 4
                    ? "grid-cols-2"
                    : "grid-cols-3",
            )}
          >
            {category.exampleImages.map((example) => (
              <div key={example.id} className="space-y-2">
                <div className="aspect-[4/3] overflow-hidden rounded-lg border-2 border-dashed border-border bg-muted/50">
                  {/* Placeholder slot for example image */}
                  <div className="flex h-full flex-col items-center justify-center p-4 text-center">
                    <ImagePlus className="mb-2 h-8 w-8 text-muted-foreground/50" />
                    <span className="text-xs text-muted-foreground">Example image slot</span>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-foreground">{example.label}</p>
                  <p className="text-xs text-muted-foreground">{example.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

interface UploadSlotProps {
  view: { id: ViewType; label: string; hint: string }
  upload: UploadedFile | null
  onFileSelect: (file: File) => void
  onDrop: (e: React.DragEvent) => void
  onRemove: () => void
}

function UploadSlot({ view, upload, onFileSelect, onDrop, onRemove }: UploadSlotProps) {
  return (
    <div className="group relative">
      {upload ? (
        <div className="relative overflow-hidden rounded-lg border border-border bg-card">
          <img
            src={upload.preview || "/placeholder.svg"}
            alt={view.label}
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/60 opacity-0 transition-opacity group-hover:opacity-100">
            <Button variant="destructive" size="sm" onClick={onRemove} className="h-8 w-8 p-0">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-2">
            <span className="text-xs font-medium text-card">{view.label}</span>
          </div>
        </div>
      ) : (
        <label
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
          className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-card transition-colors hover:border-primary hover:bg-primary/5"
        >
          <ImagePlus className="mb-2 h-6 w-6 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">{view.label}</span>
          <span className="text-xs text-muted-foreground">{view.hint}</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) onFileSelect(file)
            }}
            className="hidden"
            aria-label={`Upload ${view.label}`}
          />
        </label>
      )}
    </div>
  )
}
