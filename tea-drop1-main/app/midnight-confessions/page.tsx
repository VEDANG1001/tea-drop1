import Link from "next/link"
import { ArrowLeft, Moon, Heart, Lock, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"

export default function MidnightConfessionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mr-4 text-cyan-400 hover:text-cyan-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center space-x-3">
            <Moon className="w-8 h-8 text-cyan-400" />
            <h1 className="text-3xl font-bold text-cyan-400">Midnight Confessions</h1>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Share Confession */}
          <Card className="bg-gray-800/50 border-cyan-400/30">
            <CardHeader>
              <CardTitle className="text-cyan-400">Share Your Midnight Thoughts</CardTitle>
              <p className="text-sm text-gray-400">When the world sleeps, the heart speaks loudest</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="What keeps you awake at night? Share your deepest midnight thoughts..."
                className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400 min-h-32"
              />
              <div className="flex items-center space-x-2">
                <Badge className="bg-cyan-400/20 text-cyan-400 border-cyan-400/30">Anonymous</Badge>
                <Badge className="bg-purple-400/20 text-purple-400 border-purple-400/30">Midnight Only</Badge>
              </div>
              <Button className="w-full bg-cyan-400 hover:bg-cyan-500 text-black">
                <Send className="w-4 h-4 mr-2" />
                Share Confession
              </Button>
            </CardContent>
          </Card>

          {/* Recent Confessions */}
          <Card className="bg-gray-800/50 border-cyan-400/30">
            <CardHeader>
              <CardTitle className="text-cyan-400">Recent Midnight Confessions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-h-96 overflow-y-auto">
              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Lock className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm text-cyan-200">Anonymous • 2:47 AM</span>
                  </div>
                  <Heart className="w-4 h-4 text-red-400" />
                </div>
                <p className="text-sm">
                  I lie awake wondering if the person I was five years ago would be proud of who I've become. Sometimes
                  growth feels like losing pieces of yourself...
                </p>
              </div>

              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Lock className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm text-cyan-200">Anonymous • 3:12 AM</span>
                  </div>
                  <Heart className="w-4 h-4 text-red-400" />
                </div>
                <p className="text-sm">
                  The city looks different at 3 AM. Like it's keeping secrets too. I walk these empty streets and feel
                  less alone than I do during the day...
                </p>
              </div>

              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Lock className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm text-cyan-200">Anonymous • 1:33 AM</span>
                  </div>
                  <Heart className="w-4 h-4 text-red-400" />
                </div>
                <p className="text-sm">
                  I still write letters to people I'll never send them to. Tonight I wrote one to my younger self. I
                  wish I could tell them it gets better...
                </p>
              </div>

              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Lock className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm text-cyan-200">Anonymous • 4:01 AM</span>
                  </div>
                  <Heart className="w-4 h-4 text-red-400" />
                </div>
                <p className="text-sm">
                  There's something magical about being the only one awake in your building. Like you're the guardian of
                  everyone's dreams...
                </p>
              </div>

              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Lock className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm text-cyan-200">Anonymous • 2:15 AM</span>
                  </div>
                  <Heart className="w-4 h-4 text-red-400" />
                </div>
                <p className="text-sm">
                  I confess: I'm scared of becoming ordinary. Of waking up one day and realizing I never chased the
                  dreams that kept me up at night...
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Community Guidelines */}
        <Card className="bg-gray-800/50 border-cyan-400/30 mt-8">
          <CardHeader>
            <CardTitle className="text-cyan-400">Midnight Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="p-3 bg-gray-700/20 rounded-lg">
                <h4 className="font-medium text-cyan-300 mb-2">Safe Space</h4>
                <p className="text-gray-400">All confessions are anonymous and judgment-free</p>
              </div>
              <div className="p-3 bg-gray-700/20 rounded-lg">
                <h4 className="font-medium text-cyan-300 mb-2">Midnight Hours</h4>
                <p className="text-gray-400">Most active between 12 AM - 6 AM</p>
              </div>
              <div className="p-3 bg-gray-700/20 rounded-lg">
                <h4 className="font-medium text-cyan-300 mb-2">Support Only</h4>
                <p className="text-gray-400">Respond with kindness and understanding</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
