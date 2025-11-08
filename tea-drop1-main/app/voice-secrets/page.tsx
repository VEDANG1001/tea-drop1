import Link from "next/link"
import { ArrowLeft, Mic, Play, Pause, Volume2, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"

export default function VoiceSecretsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mr-4 text-gray-400 hover:text-gray-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center space-x-3">
            <Mic className="w-8 h-8 text-gray-400" />
            <h1 className="text-3xl font-bold text-gray-400">Voice Secrets</h1>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Record Voice Secret */}
          <Card className="bg-gray-800/50 border-gray-400/30">
            <CardHeader>
              <CardTitle className="text-gray-400">Share Your Voice</CardTitle>
              <p className="text-sm text-gray-500">Sometimes words need to be heard, not just read</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-32 h-32 bg-gray-700/30 rounded-full flex items-center justify-center border-2 border-gray-400/30">
                  <Mic className="w-12 h-12 text-gray-400" />
                </div>
                <Button className="bg-red-500 hover:bg-red-600 text-white px-8">
                  <Mic className="w-4 h-4 mr-2" />
                  Start Recording
                </Button>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Recording Quality</span>
                  <Badge className="bg-gray-400/20 text-gray-400 border-gray-400/30">High</Badge>
                </div>
                <div className="flex items-center space-x-2">
                  <Volume2 className="w-4 h-4 text-gray-400" />
                  <Slider defaultValue={[75]} max={100} step={1} className="flex-1" />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm text-gray-400">Privacy Settings</p>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    className="border-gray-400/50 text-gray-400 hover:bg-gray-400/20 bg-transparent text-xs"
                  >
                    Anonymous
                  </Button>
                  <Button
                    variant="outline"
                    className="border-gray-400/50 text-gray-400 hover:bg-gray-400/20 bg-transparent text-xs"
                  >
                    Voice Disguise
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Voice Secrets Feed */}
          <Card className="bg-gray-800/50 border-gray-400/30">
            <CardHeader>
              <CardTitle className="text-gray-400">Recent Voice Secrets</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-h-96 overflow-y-auto">
              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-purple-400/20 rounded-full flex items-center justify-center">
                      <Mic className="w-4 h-4 text-purple-400" />
                    </div>
                    <span className="text-sm text-gray-300">Anonymous • 1 hour ago</span>
                  </div>
                  <Heart className="w-4 h-4 text-red-400" />
                </div>
                <div className="flex items-center space-x-3 bg-gray-800/50 rounded-lg p-3">
                  <Button size="sm" variant="ghost" className="text-purple-400">
                    <Play className="w-4 h-4" />
                  </Button>
                  <div className="flex-1">
                    <div className="h-2 bg-gray-600 rounded-full">
                      <div className="h-2 bg-purple-400 rounded-full w-1/3"></div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">2:34</span>
                </div>
                <p className="text-sm text-gray-400 mt-2">A whispered confession about dreams deferred...</p>
              </div>

              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-cyan-400/20 rounded-full flex items-center justify-center">
                      <Mic className="w-4 h-4 text-cyan-400" />
                    </div>
                    <span className="text-sm text-gray-300">Anonymous • 3 hours ago</span>
                  </div>
                  <Heart className="w-4 h-4 text-red-400" />
                </div>
                <div className="flex items-center space-x-3 bg-gray-800/50 rounded-lg p-3">
                  <Button size="sm" variant="ghost" className="text-cyan-400">
                    <Play className="w-4 h-4" />
                  </Button>
                  <div className="flex-1">
                    <div className="h-2 bg-gray-600 rounded-full">
                      <div className="h-2 bg-cyan-400 rounded-full w-2/3"></div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">1:47</span>
                </div>
                <p className="text-sm text-gray-400 mt-2">Late night thoughts about finding purpose...</p>
              </div>

              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-green-400/20 rounded-full flex items-center justify-center">
                      <Mic className="w-4 h-4 text-green-400" />
                    </div>
                    <span className="text-sm text-gray-300">Anonymous • 6 hours ago</span>
                  </div>
                  <Heart className="w-4 h-4 text-red-400" />
                </div>
                <div className="flex items-center space-x-3 bg-gray-800/50 rounded-lg p-3">
                  <Button size="sm" variant="ghost" className="text-green-400">
                    <Pause className="w-4 h-4" />
                  </Button>
                  <div className="flex-1">
                    <div className="h-2 bg-gray-600 rounded-full">
                      <div className="h-2 bg-green-400 rounded-full w-full"></div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">3:12</span>
                </div>
                <p className="text-sm text-gray-400 mt-2">A heartfelt message about overcoming fears...</p>
              </div>

              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-orange-400/20 rounded-full flex items-center justify-center">
                      <Mic className="w-4 h-4 text-orange-400" />
                    </div>
                    <span className="text-sm text-gray-300">Anonymous • 12 hours ago</span>
                  </div>
                  <Heart className="w-4 h-4 text-red-400" />
                </div>
                <div className="flex items-center space-x-3 bg-gray-800/50 rounded-lg p-3">
                  <Button size="sm" variant="ghost" className="text-orange-400">
                    <Play className="w-4 h-4" />
                  </Button>
                  <div className="flex-1">
                    <div className="h-2 bg-gray-600 rounded-full">
                      <div className="h-2 bg-orange-400 rounded-full w-1/4"></div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">4:23</span>
                </div>
                <p className="text-sm text-gray-400 mt-2">Sharing a childhood memory that still brings tears...</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Voice Guidelines */}
        <Card className="bg-gray-800/50 border-gray-400/30 mt-8">
          <CardHeader>
            <CardTitle className="text-gray-400">Voice Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="p-3 bg-gray-700/20 rounded-lg">
                <h4 className="font-medium text-gray-300 mb-2">Anonymous Voice</h4>
                <p className="text-gray-400">All recordings are anonymous with optional voice disguise</p>
              </div>
              <div className="p-3 bg-gray-700/20 rounded-lg">
                <h4 className="font-medium text-gray-300 mb-2">Time Limit</h4>
                <p className="text-gray-400">Maximum 5 minutes per voice secret</p>
              </div>
              <div className="p-3 bg-gray-700/20 rounded-lg">
                <h4 className="font-medium text-gray-300 mb-2">Respectful Listening</h4>
                <p className="text-gray-400">Listen with empathy and respond with kindness</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
