import Link from "next/link"
import { ArrowLeft, TrendingUp, FlameIcon as Fire, Eye, Heart, MessageCircle, Share, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TrendingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mr-4 text-orange-400 hover:text-orange-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-8 h-8 text-orange-400" />
            <h1 className="text-3xl font-bold text-orange-400">Trending Now</h1>
          </div>
        </div>

        <Tabs defaultValue="hot" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gray-800/50">
            <TabsTrigger
              value="hot"
              className="data-[state=active]:bg-orange-400/20 data-[state=active]:text-orange-400"
            >
              🔥 Hot
            </TabsTrigger>
            <TabsTrigger
              value="rising"
              className="data-[state=active]:bg-green-400/20 data-[state=active]:text-green-400"
            >
              📈 Rising
            </TabsTrigger>
            <TabsTrigger value="new" className="data-[state=active]:bg-blue-400/20 data-[state=active]:text-blue-400">
              ✨ New
            </TabsTrigger>
            <TabsTrigger
              value="top"
              className="data-[state=active]:bg-purple-400/20 data-[state=active]:text-purple-400"
            >
              👑 Top
            </TabsTrigger>
          </TabsList>

          <TabsContent value="hot" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Hot Topics */}
              <Card className="bg-gray-800/50 border-orange-400/30">
                <CardHeader>
                  <CardTitle className="text-orange-400 flex items-center">
                    <Fire className="w-5 h-5 mr-2" />
                    Hottest Topics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Midnight Confessions</span>
                      <Badge className="bg-red-400/20 text-red-400 border-red-400/30">🔥 Hot</Badge>
                    </div>
                    <Progress value={95} className="h-2" />
                    <p className="text-xs text-gray-400">2,847 active discussions</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Anonymous Art</span>
                      <Badge className="bg-orange-400/20 text-orange-400 border-orange-400/30">🔥 Trending</Badge>
                    </div>
                    <Progress value={78} className="h-2" />
                    <p className="text-xs text-gray-400">1,923 collaborations</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Voice Secrets</span>
                      <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">🔥 Rising</Badge>
                    </div>
                    <Progress value={65} className="h-2" />
                    <p className="text-xs text-gray-400">1,456 voice notes</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Hidden Memories</span>
                      <Badge className="bg-purple-400/20 text-purple-400 border-purple-400/30">💎 Popular</Badge>
                    </div>
                    <Progress value={52} className="h-2" />
                    <p className="text-xs text-gray-400">1,234 memories shared</p>
                  </div>
                </CardContent>
              </Card>

              {/* Trending Posts */}
              <div className="md:col-span-2">
                <Card className="bg-gray-800/50 border-orange-400/30">
                  <CardHeader>
                    <CardTitle className="text-orange-400">Trending Posts</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 max-h-96 overflow-y-auto">
                    <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-cyan-400/20 text-cyan-400 border-cyan-400/30">Drop</Badge>
                          <span className="text-sm text-gray-300">Anonymous • 2 hours ago</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Fire className="w-4 h-4 text-orange-400" />
                          <span className="text-xs text-orange-400">Hot</span>
                        </div>
                      </div>
                      <p className="text-sm mb-3">
                        Sometimes the best conversations happen at 3 AM when the world is quiet and your thoughts are
                        loudest...
                      </p>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4 text-red-400" />
                          <span className="text-xs text-gray-400">1.2k</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageCircle className="w-4 h-4 text-blue-400" />
                          <span className="text-xs text-gray-400">347</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Share className="w-4 h-4 text-green-400" />
                          <span className="text-xs text-gray-400">89</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-pink-400/20 text-pink-400 border-pink-400/30">Confession</Badge>
                          <span className="text-sm text-gray-300">Anonymous • 4 hours ago</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <TrendingUp className="w-4 h-4 text-green-400" />
                          <span className="text-xs text-green-400">Rising</span>
                        </div>
                      </div>
                      <p className="text-sm mb-3">
                        I've been carrying this secret for years, and tonight feels like the right time to let it go...
                      </p>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4 text-red-400" />
                          <span className="text-xs text-gray-400">892</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageCircle className="w-4 h-4 text-blue-400" />
                          <span className="text-xs text-gray-400">234</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Share className="w-4 h-4 text-green-400" />
                          <span className="text-xs text-gray-400">56</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-blue-400/20 text-blue-400 border-blue-400/30">Collab</Badge>
                          <span className="text-sm text-gray-300">@creative_minds • 6 hours ago</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Eye className="w-4 h-4 text-purple-400" />
                          <span className="text-xs text-purple-400">Viral</span>
                        </div>
                      </div>
                      <p className="text-sm mb-3">
                        Building a song together, one instrument at a time. Each contributor adds their musical voice to
                        create something beautiful...
                      </p>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4 text-red-400" />
                          <span className="text-xs text-gray-400">2.1k</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageCircle className="w-4 h-4 text-blue-400" />
                          <span className="text-xs text-gray-400">567</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Share className="w-4 h-4 text-green-400" />
                          <span className="text-xs text-gray-400">123</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="rising" className="space-y-6">
            <Card className="bg-gray-800/50 border-green-400/30">
              <CardHeader>
                <CardTitle className="text-green-400">Rising Content</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-green-400/20 text-green-400 border-green-400/30">📈 +245% growth</Badge>
                    <Clock className="w-4 h-4 text-gray-400" />
                  </div>
                  <h3 className="font-medium mb-2">Late Night Philosophy</h3>
                  <p className="text-sm text-gray-300">
                    Deep conversations about existence are gaining momentum in the community
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="new" className="space-y-6">
            <Card className="bg-gray-800/50 border-blue-400/30">
              <CardHeader>
                <CardTitle className="text-blue-400">Fresh Content</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-blue-400/20 text-blue-400 border-blue-400/30">✨ Just posted</Badge>
                    <span className="text-xs text-gray-400">2 minutes ago</span>
                  </div>
                  <p className="text-sm">New anonymous collaboration starting: "Digital Dreams Collective"</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="top" className="space-y-6">
            <Card className="bg-gray-800/50 border-purple-400/30">
              <CardHeader>
                <CardTitle className="text-purple-400">All-Time Favorites</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-purple-400/20 text-purple-400 border-purple-400/30">👑 Hall of Fame</Badge>
                    <div className="flex items-center space-x-1">
                      <Heart className="w-4 h-4 text-red-400" />
                      <span className="text-xs text-gray-400">15.2k</span>
                    </div>
                  </div>
                  <p className="text-sm">"The letter I never sent" - A confession that touched thousands of hearts</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Trending Statistics */}
        <Card className="bg-gray-800/50 border-orange-400/30 mt-8">
          <CardHeader>
            <CardTitle className="text-orange-400">Trending Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <Fire className="w-8 h-8 text-red-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-red-400">47</p>
                <p className="text-sm text-gray-400">Hot topics</p>
              </div>
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-400">23</p>
                <p className="text-sm text-gray-400">Rising fast</p>
              </div>
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <Eye className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-400">156k</p>
                <p className="text-sm text-gray-400">Total views today</p>
              </div>
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <Heart className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-400">12.3k</p>
                <p className="text-sm text-gray-400">Interactions</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
