import Link from "next/link"
import { ArrowLeft, Sparkles, Heart, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export default function ConfessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mr-4 text-pink-400 hover:text-pink-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center space-x-3">
            <Sparkles className="w-8 h-8 text-pink-400" />
            <h1 className="text-3xl font-bold text-pink-400">Confess Your Heart</h1>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Create Confession */}
          <Card className="bg-gray-800/50 border-pink-400/30">
            <CardHeader>
              <CardTitle className="text-pink-400">Share Your Confession</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="What's weighing on your heart? Share your deepest thoughts safely..."
                className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400 min-h-32"
              />
              <div className="flex items-center space-x-2">
                <Switch id="anonymous" />
                <Label htmlFor="anonymous" className="text-sm text-gray-300">
                  Keep completely anonymous
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="private" />
                <Label htmlFor="private" className="text-sm text-gray-300">
                  Private confession (only you can see)
                </Label>
              </div>
              <Button className="w-full bg-pink-400 hover:bg-pink-500 text-black">
                <Heart className="w-4 h-4 mr-2" />
                Confess
              </Button>
            </CardContent>
          </Card>

          {/* Anonymous Confessions */}
          <Card className="bg-gray-800/50 border-pink-400/30">
            <CardHeader>
              <CardTitle className="text-pink-400">Anonymous Confessions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center mb-2">
                  <Lock className="w-4 h-4 text-pink-400 mr-2" />
                  <p className="text-sm text-gray-300">Anonymous • 1 hour ago</p>
                </div>
                <p>I've been carrying this secret for years, and it's time to let it go...</p>
              </div>
              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center mb-2">
                  <Lock className="w-4 h-4 text-pink-400 mr-2" />
                  <p className="text-sm text-gray-300">Anonymous • 3 hours ago</p>
                </div>
                <p>Sometimes I wonder if anyone would notice if I just disappeared for a while...</p>
              </div>
              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center mb-2">
                  <Lock className="w-4 h-4 text-pink-400 mr-2" />
                  <p className="text-sm text-gray-300">Anonymous • 6 hours ago</p>
                </div>
                <p>I still think about the person I let go, even though it was the right thing to do...</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
