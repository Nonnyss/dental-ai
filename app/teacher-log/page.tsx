"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Eye,
  Filter,
  Search,
  Sparkles,
  User,
  X,
  ImageIcon,
} from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

// Mock data for student submissions
const mockSubmissions = [
  {
    id: "1",
    studentName: "John Smith",
    studentId: "STU001",
    submittedAt: "2024-01-15T10:30:00",
    status: "pass" as const,
    totalImages: 12,
    passedImages: 11,
    categories: {
      occlusal: { uploaded: 2, passed: 2 },
      frontal: { uploaded: 3, passed: 3 },
      buccal: { uploaded: 4, passed: 3 },
      lingual: { uploaded: 2, passed: 2 },
      oblique: { uploaded: 1, passed: 1 },
      chin: { uploaded: 0, passed: 0 },
    },
  },
  {
    id: "2",
    studentName: "Sarah Johnson",
    studentId: "STU002",
    submittedAt: "2024-01-15T09:15:00",
    status: "fail" as const,
    totalImages: 8,
    passedImages: 5,
    categories: {
      occlusal: { uploaded: 2, passed: 1 },
      frontal: { uploaded: 2, passed: 2 },
      buccal: { uploaded: 2, passed: 1 },
      lingual: { uploaded: 1, passed: 1 },
      oblique: { uploaded: 1, passed: 0 },
      chin: { uploaded: 0, passed: 0 },
    },
  },
  {
    id: "3",
    studentName: "Michael Chen",
    studentId: "STU003",
    submittedAt: "2024-01-14T16:45:00",
    status: "pass" as const,
    totalImages: 15,
    passedImages: 14,
    categories: {
      occlusal: { uploaded: 2, passed: 2 },
      frontal: { uploaded: 3, passed: 3 },
      buccal: { uploaded: 5, passed: 5 },
      lingual: { uploaded: 3, passed: 3 },
      oblique: { uploaded: 2, passed: 1 },
      chin: { uploaded: 0, passed: 0 },
    },
  },
  {
    id: "4",
    studentName: "Emily Davis",
    studentId: "STU004",
    submittedAt: "2024-01-14T14:20:00",
    status: "pass" as const,
    totalImages: 10,
    passedImages: 9,
    categories: {
      occlusal: { uploaded: 2, passed: 2 },
      frontal: { uploaded: 2, passed: 2 },
      buccal: { uploaded: 3, passed: 3 },
      lingual: { uploaded: 2, passed: 1 },
      oblique: { uploaded: 1, passed: 1 },
      chin: { uploaded: 0, passed: 0 },
    },
  },
  {
    id: "5",
    studentName: "David Wilson",
    studentId: "STU005",
    submittedAt: "2024-01-13T11:00:00",
    status: "fail" as const,
    totalImages: 6,
    passedImages: 3,
    categories: {
      occlusal: { uploaded: 1, passed: 0 },
      frontal: { uploaded: 2, passed: 1 },
      buccal: { uploaded: 2, passed: 1 },
      lingual: { uploaded: 1, passed: 1 },
      oblique: { uploaded: 0, passed: 0 },
      chin: { uploaded: 0, passed: 0 },
    },
  },
]

type Submission = (typeof mockSubmissions)[0]

export default function TeacherLogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "pass" | "fail">("all")
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null)

  const filteredSubmissions = mockSubmissions.filter((submission) => {
    const matchesSearch =
      submission.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      submission.studentId.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || submission.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const stats = {
    total: mockSubmissions.length,
    passed: mockSubmissions.filter((s) => s.status === "pass").length,
    failed: mockSubmissions.filter((s) => s.status === "fail").length,
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Back</span>
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="text-lg font-semibold text-foreground">Teacher Dashboard</span>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <h1 className="mb-6 text-2xl font-bold text-foreground">Student Submission Log</h1>
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                  <User className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                  <p className="text-sm text-muted-foreground">Total Submissions</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                  <Check className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stats.passed}</p>
                  <p className="text-sm text-muted-foreground">Passed</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                  <X className="h-5 w-5 text-destructive" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stats.failed}</p>
                  <p className="text-sm text-muted-foreground">Needs Review</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex items-center gap-3">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as typeof statusFilter)}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Filter status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pass">Passed</SelectItem>
                  <SelectItem value="fail">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Submissions List */}
      <section className="py-6">
        <div className="mx-auto max-w-6xl px-4">
          {filteredSubmissions.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">No submissions found matching your criteria.</p>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredSubmissions.map((submission) => (
                <SubmissionCard
                  key={submission.id}
                  submission={submission}
                  onViewDetails={() => setSelectedSubmission(submission)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Details Modal */}
      {selectedSubmission && (
        <SubmissionDetailsModal
          submission={selectedSubmission}
          open={!!selectedSubmission}
          onOpenChange={(open) => !open && setSelectedSubmission(null)}
        />
      )}
    </div>
  )
}

interface SubmissionCardProps {
  submission: Submission
  onViewDetails: () => void
}

function SubmissionCard({ submission, onViewDetails }: SubmissionCardProps) {
  const passRate = Math.round((submission.passedImages / submission.totalImages) * 100)
  const submittedDate = new Date(submission.submittedAt)

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <User className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground">{submission.studentName}</h3>
              <Badge variant="secondary" className="text-xs">
                {submission.studentId}
              </Badge>
            </div>
            <div className="mt-1 flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {submittedDate.toLocaleDateString()}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {submittedDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
              <span className="flex items-center gap-1">
                <ImageIcon className="h-3.5 w-3.5" />
                {submission.totalImages} images
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <Badge
              className={cn(
                "mb-1",
                submission.status === "pass"
                  ? "bg-green-500 text-white hover:bg-green-500/90"
                  : "bg-destructive text-destructive-foreground",
              )}
            >
              {submission.status === "pass" ? "Passed" : "Needs Review"}
            </Badge>
            <p className="text-sm text-muted-foreground">
              {submission.passedImages}/{submission.totalImages} ({passRate}%)
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onViewDetails} className="gap-1">
            <Eye className="h-4 w-4" />
            View
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}

interface SubmissionDetailsModalProps {
  submission: Submission
  open: boolean
  onOpenChange: (open: boolean) => void
}

function SubmissionDetailsModal({ submission, open, onOpenChange }: SubmissionDetailsModalProps) {
  const categories = [
    { key: "occlusal", label: "Occlusal View", total: 2 },
    { key: "frontal", label: "Frontal View", total: 3 },
    { key: "buccal", label: "Buccal View", total: 5 },
    { key: "lingual", label: "Lingual View", total: 3 },
    { key: "oblique", label: "Oblique View", total: 2 },
    { key: "chin", label: "Chin Angle", total: 1 },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            {submission.studentName}
            <Badge variant="secondary" className="ml-2">
              {submission.studentId}
            </Badge>
          </DialogTitle>
          <DialogDescription>
            Submitted on {new Date(submission.submittedAt).toLocaleDateString()} at{" "}
            {new Date(submission.submittedAt).toLocaleTimeString()}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-6">
          {/* Overall Status */}
          <div className="flex items-center justify-between rounded-lg bg-muted/50 p-4">
            <div>
              <p className="text-sm text-muted-foreground">Overall Result</p>
              <p className="text-xl font-semibold text-foreground">
                {submission.passedImages} of {submission.totalImages} images passed
              </p>
            </div>
            <Badge
              className={cn(
                "text-base px-4 py-1",
                submission.status === "pass"
                  ? "bg-green-500 text-white hover:bg-green-500/90"
                  : "bg-destructive text-destructive-foreground",
              )}
            >
              {submission.status === "pass" ? "Passed" : "Needs Review"}
            </Badge>
          </div>

          {/* Category Breakdown */}
          <div>
            <h4 className="mb-3 font-medium text-foreground">Category Breakdown</h4>
            <div className="space-y-2">
              {categories.map((cat) => {
                const data = submission.categories[cat.key as keyof typeof submission.categories]
                const isComplete = data.uploaded === cat.total
                const allPassed = data.passed === data.uploaded && data.uploaded > 0

                return (
                  <div key={cat.key} className="flex items-center justify-between rounded-lg border border-border p-3">
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-foreground">{cat.label}</span>
                      {data.uploaded === 0 && (
                        <Badge variant="outline" className="text-xs">
                          Not submitted
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      {data.uploaded > 0 && (
                        <>
                          <span className="text-sm text-muted-foreground">
                            {data.uploaded}/{cat.total} uploaded
                          </span>
                          <Badge
                            variant={allPassed ? "default" : "destructive"}
                            className={cn("text-xs", allPassed && "bg-green-500 hover:bg-green-500/90")}
                          >
                            {data.passed}/{data.uploaded} passed
                          </Badge>
                        </>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
