import Link from "next/link"
import { ArrowLeft, BarChart3, TrendingUp, Users, Heart, MessageCircle, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mr-4 text-purple-400 hover:text-purple-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center space-x-3">
            <BarChart3 className="w-8 h-8 text-purple-400" />
            <h1 className="text-3xl font-bold text-purple-400">Community Insights</h1>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Stats Cards */}
          <Card className="bg-gray-800/50 border-cyan-400/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-cyan-400 text-sm">Total Drops</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <MessageCircle className="w-5 h-5 text-cyan-400" />
                <span className="text-2xl font-bold">1,247</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">+12% from last week</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-pink-400/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-pink-400 text-sm">Active Confessions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-pink-400" />
                <span className="text-2xl font-bold">892</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">+8% from last week</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-green-400/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-green-400 text-sm">Community Members</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-green-400" />
                <span className="text-2xl font-bold">3,456</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">+23% from last month</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Trending Topics */}
          <Card className="bg-gray-800/50 border-purple-400/30">
            <CardHeader>
              <CardTitle className="text-purple-400">Trending Topics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Midnight Thoughts</span>
                  <span className="text-xs text-gray-400">234 drops</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Life Changes</span>
                  <span className="text-xs text-gray-400">189 drops</span>
                </div>
                <Progress value={68} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Dreams & Aspirations</span>
                  <span className="text-xs text-gray-400">156 drops</span>
                </div>
                <Progress value={56} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Relationships</span>
                  <span className="text-xs text-gray-400">143 drops</span>
                </div>
                <Progress value={51} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Self Discovery</span>
                  <span className="text-xs text-gray-400">127 drops</span>
                </div>
                <Progress value={46} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Community Activity */}
          <Card className="bg-gray-800/50 border-purple-400/30">
            <CardHeader>
              <CardTitle className="text-purple-400">Peak Activity Hours</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-4 gap-4 text-center">
                <div className="p-3 bg-gray-700/30 rounded-lg">
                  <p className="text-xs text-gray-400">12-6 AM</p>
                  <p className="text-lg font-bold text-cyan-400">High</p>
                </div>
                <div className="p-3 bg-gray-700/30 rounded-lg">
                  <p className="text-xs text-gray-400">6-12 PM</p>
                  <p className="text-lg font-bold text-gray-400">Low</p>
                </div>
                <div className="p-3 bg-gray-700/30 rounded-lg">
                  <p className="text-xs text-gray-400">12-6 PM</p>
                  <p className="text-lg font-bold text-orange-400">Med</p>
                </div>
                <div className="p-3 bg-gray-700/30 rounded-lg">
                  <p className="text-xs text-gray-400">6-12 AM</p>
                  <p className="text-lg font-bold text-green-400">High</p>
                </div>
              </div>

              <div className="space-y-3 mt-6">
                <h4 className="text-sm font-medium text-gray-300">Most Active Categories</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-gray-700/20 rounded">
                    <span className="text-sm">Confessions</span>
                    <div className="flex items-center space-x-2">
                      <Eye className="w-4 h-4 text-pink-400" />
                      <span className="text-xs text-gray-400">42%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-gray-700/20 rounded">
                    <span className="text-sm">Drops</span>
                    <div className="flex items-center space-x-2">
                      <Eye className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs text-gray-400">31%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-gray-700/20 rounded">
                    <span className="text-sm">Whispers</span>
                    <div className="flex items-center space-x-2">
                      <Eye className="w-4 h-4 text-orange-400" />
                      <span className="text-xs text-gray-400">18%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-gray-700/20 rounded">
                    <span className="text-sm">Gifts</span>
                    <div className="flex items-center space-x-2">
                      <Eye className="w-4 h-4 text-green-400" />
                      <span className="text-xs text-gray-400">9%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Highlights */}
        <Card className="bg-gray-800/50 border-purple-400/30 mt-8">
          <CardHeader>
            <CardTitle className="text-purple-400">Community Highlights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="text-sm font-medium text-green-400">Trending Up</span>
              </div>
              <p className="text-sm">
                Late-night philosophical discussions are becoming increasingly popular, with 67% more engagement this
                week.
              </p>
            </div>

            <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
              <div className="flex items-center space-x-2 mb-2">
                <Heart className="w-4 h-4 text-pink-400" />
                <span className="text-sm font-medium text-pink-400">Community Love</span>
              </div>
              <p className="text-sm">
                Gift exchanges have increased by 45% this month, showing our community's growing kindness and support.
              </p>
            </div>

            <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium text-blue-400">New Connections</span>
              </div>
              <p className="text-sm">
                Anonymous collaborations are fostering meaningful connections, with 156 new friendships formed this
                week.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
