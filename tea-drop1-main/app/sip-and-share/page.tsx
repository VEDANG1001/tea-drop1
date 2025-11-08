import Link from "next/link"
import { ArrowLeft, Coffee, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function SipAndSharePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mr-4 text-green-400 hover:text-green-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center space-x-3">
            <Coffee className="w-8 h-8 text-green-400" />
            <h1 className="text-3xl font-bold text-green-400">Sip & Share</h1>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Share Your Moment */}
          <Card className="bg-gray-800/50 border-green-400/30">
            <CardHeader>
              <CardTitle className="text-green-400">Share Your Moment</CardTitle>
              <p className="text-sm text-gray-400">What's in your cup? What's on your mind?</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2 mb-4">
                <Coffee className="w-5 h-5 text-green-400" />
                <span className="text-sm text-green-300">Currently sipping...</span>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-4">
                <Button
                  variant="outline"
                  className="border-green-400/50 text-green-400 hover:bg-green-400/20 bg-transparent text-xs"
                >
                  ☕ Coffee
                </Button>
                <Button
                  variant="outline"
                  className="border-green-400/50 text-green-400 hover:bg-green-400/20 bg-transparent text-xs"
                >
                  🍵 Tea
                </Button>
                <Button
                  variant="outline"
                  className="border-green-400/50 text-green-400 hover:bg-green-400/20 bg-transparent text-xs"
                >
                  🥤 Other
                </Button>
                <Button
                  variant="outline"
                  className="border-green-400/50 text-green-400 hover:bg-green-400/20 bg-transparent text-xs"
                >
                  💧 Water
                </Button>
              </div>
              <Textarea
                placeholder="Share what's on your mind while you sip... A thought, a story, a moment of gratitude..."
                className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400 min-h-32"
              />
              <div className="flex items-center space-x-2">
                <Badge className="bg-green-400/20 text-green-400 border-green-400/30">Casual</Badge>
                <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">Cozy</Badge>
              </div>
              <Button className="w-full bg-green-400 hover:bg-green-500 text-black">
                <Coffee className="w-4 h-4 mr-2" />
                Share & Sip
              </Button>
            </CardContent>
          </Card>

          {/* Live Sip Sessions */}
          <div className="md:col-span-2 space-y-6">
            <Card className="bg-gray-800/50 border-green-400/30">
              <CardHeader>
                <CardTitle className="text-green-400">Live Sip Sessions</CardTitle>
                <p className="text-sm text-gray-400">Join others for real-time conversations</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-orange-400/20 rounded-full flex items-center justify-center">
                        <Coffee className="w-5 h-5 text-orange-400" />
                      </div>
                      <div>
                        <h3 className="font-medium">Morning Coffee Circle</h3>
                        <p className="text-sm text-gray-400">8 people sipping • Started 15 min ago</p>
                      </div>
                    </div>
                    <Badge className="bg-green-400/20 text-green-400 border-green-400/30">Live</Badge>
                  </div>
                  <p className="text-sm text-gray-300 mb-3">
                    Sharing morning thoughts and setting intentions for the day
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      <Avatar className="w-6 h-6 border-2 border-gray-800">
                        <AvatarFallback className="bg-orange-400 text-black text-xs">A</AvatarFallback>
                      </Avatar>
                      <Avatar className="w-6 h-6 border-2 border-gray-800">
                        <AvatarFallback className="bg-cyan-400 text-black text-xs">B</AvatarFallback>
                      </Avatar>
                      <Avatar className="w-6 h-6 border-2 border-gray-800">
                        <AvatarFallback className="bg-pink-400 text-black text-xs">C</AvatarFallback>
                      </Avatar>
                    </div>
                    <Button size="sm" className="bg-orange-400 hover:bg-orange-500 text-black">
                      Join Circle
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-400/20 rounded-full flex items-center justify-center">
                        <Coffee className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <h3 className="font-medium">Evening Wind Down</h3>
                        <p className="text-sm text-gray-400">5 people sipping • Started 5 min ago</p>
                      </div>
                    </div>
                    <Badge className="bg-purple-400/20 text-purple-400 border-purple-400/30">Chill</Badge>
                  </div>
                  <p className="text-sm text-gray-300 mb-3">
                    Reflecting on the day with herbal tea and gentle conversation
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      <Avatar className="w-6 h-6 border-2 border-gray-800">
                        <AvatarFallback className="bg-purple-400 text-black text-xs">D</AvatarFallback>
                      </Avatar>
                      <Avatar className="w-6 h-6 border-2 border-gray-800">
                        <AvatarFallback className="bg-green-400 text-black text-xs">E</AvatarFallback>
                      </Avatar>
                    </div>
                    <Button size="sm" className="bg-purple-400 hover:bg-purple-500 text-black">
                      Join Circle
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Sips */}
            <Card className="bg-gray-800/50 border-green-400/30">
              <CardHeader>
                <CardTitle className="text-green-400">Recent Sips & Shares</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 max-h-64 overflow-y-auto">
                <div className="p-3 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs">☕</span>
                      <span className="text-sm text-green-200">@morning_person • 10 min ago</span>
                    </div>
                    <Heart className="w-4 h-4 text-red-400" />
                  </div>
                  <p className="text-sm">
                    First cup of the day hits different when you watch the sunrise. Grateful for these quiet moments
                    before the world wakes up.
                  </p>
                </div>

                <div className="p-3 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs">🍵</span>
                      <span className="text-sm text-green-200">@tea_lover • 25 min ago</span>
                    </div>
                    <Heart className="w-4 h-4 text-red-400" />
                  </div>
                  <p className="text-sm">
                    Chamomile tea and a good book. Sometimes the simplest pleasures are the most profound.
                  </p>
                </div>

                <div className="p-3 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs">☕</span>
                      <span className="text-sm text-green-200">@night_owl • 1 hour ago</span>
                    </div>
                    <Heart className="w-4 h-4 text-red-400" />
                  </div>
                  <p className="text-sm">
                    Late night coffee and coding. The bugs seem less scary when you have caffeine as your companion.
                  </p>
                </div>

                <div className="p-3 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs">🥤</span>
                      <span className="text-sm text-green-200">@creative_soul • 2 hours ago</span>
                    </div>
                    <Heart className="w-4 h-4 text-red-400" />
                  </div>
                  <p className="text-sm">
                    Smoothie break between painting sessions. The colors in my cup match the sunset I'm trying to
                    capture on canvas.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Sip Statistics */}
        <Card className="bg-gray-800/50 border-green-400/30 mt-8">
          <CardHeader>
            <CardTitle className="text-green-400">Community Sip Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <div className="text-2xl mb-2">☕</div>
                <p className="text-lg font-bold text-orange-400">1,247</p>
                <p className="text-sm text-gray-400">Coffee moments</p>
              </div>
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <div className="text-2xl mb-2">🍵</div>
                <p className="text-lg font-bold text-green-400">892</p>
                <p className="text-sm text-gray-400">Tea sessions</p>
              </div>
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <div className="text-2xl mb-2">👥</div>
                <p className="text-lg font-bold text-blue-400">156</p>
                <p className="text-sm text-gray-400">Active sippers</p>
              </div>
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <div className="text-2xl mb-2">⭐</div>
                <p className="text-lg font-bold text-yellow-400">2,341</p>
                <p className="text-sm text-gray-400">Moments shared</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
