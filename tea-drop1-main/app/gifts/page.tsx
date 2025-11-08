import Link from "next/link"
import { ArrowLeft, Gift, Heart, Star, Send, Package, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export default function GiftsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <Link href="/">
              <Button variant="ghost" size="sm" className="mr-4 text-green-400 hover:text-green-300">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="flex items-center space-x-3">
              <Gift className="w-8 h-8 text-green-400" />
              <h1 className="text-3xl font-bold text-green-400">Gift Center</h1>
            </div>
          </div>
          <Button className="bg-green-400 hover:bg-green-500 text-black">
            <Package className="w-4 h-4 mr-2" />
            Send Gift
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Send Gift */}
          <Card className="bg-gray-800/50 border-green-400/30">
            <CardHeader>
              <CardTitle className="text-green-400">Send a Thoughtful Gift</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="recipient" className="text-sm text-green-200">
                  Send to
                </Label>
                <Input
                  id="recipient"
                  placeholder="Username or email..."
                  className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <Button className="h-16 bg-gray-700/30 border border-green-400/50 hover:bg-gray-600/40 flex flex-col items-center justify-center">
                  <Heart className="w-5 h-5 text-red-400 mb-1" />
                  <span className="text-xs">Love</span>
                </Button>
                <Button className="h-16 bg-gray-700/30 border border-green-400/50 hover:bg-gray-600/40 flex flex-col items-center justify-center">
                  <Star className="w-5 h-5 text-yellow-400 mb-1" />
                  <span className="text-xs">Support</span>
                </Button>
                <Button className="h-16 bg-gray-700/30 border border-green-400/50 hover:bg-gray-600/40 flex flex-col items-center justify-center">
                  <Sparkles className="w-5 h-5 text-purple-400 mb-1" />
                  <span className="text-xs">Joy</span>
                </Button>
              </div>

              <Textarea
                placeholder="Add a personal message with your gift..."
                className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400"
              />

              <div className="space-y-2">
                <Label className="text-sm text-green-200">Gift Type</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    className="border-green-400/50 text-green-400 hover:bg-green-400/20 bg-transparent"
                  >
                    Virtual Hug
                  </Button>
                  <Button
                    variant="outline"
                    className="border-green-400/50 text-green-400 hover:bg-green-400/20 bg-transparent"
                  >
                    Kind Words
                  </Button>
                  <Button
                    variant="outline"
                    className="border-green-400/50 text-green-400 hover:bg-green-400/20 bg-transparent"
                  >
                    Memory Share
                  </Button>
                  <Button
                    variant="outline"
                    className="border-green-400/50 text-green-400 hover:bg-green-400/20 bg-transparent"
                  >
                    Encouragement
                  </Button>
                </div>
              </div>

              <Button className="w-full bg-green-400 hover:bg-green-500 text-black">
                <Send className="w-4 h-4 mr-2" />
                Send Gift
              </Button>
            </CardContent>
          </Card>

          {/* Gift Gallery & Recent Gifts */}
          <div className="md:col-span-2 space-y-6">
            {/* Popular Gifts */}
            <Card className="bg-gray-800/50 border-green-400/30">
              <CardHeader>
                <CardTitle className="text-green-400">Popular Gifts Today</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-gray-700/30 rounded-lg text-center border border-gray-600/30">
                    <Heart className="w-8 h-8 text-red-400 mx-auto mb-2" />
                    <p className="text-sm font-medium">Virtual Hug</p>
                    <p className="text-xs text-gray-400">247 sent today</p>
                  </div>
                  <div className="p-4 bg-gray-700/30 rounded-lg text-center border border-gray-600/30">
                    <Star className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                    <p className="text-sm font-medium">Encouragement</p>
                    <p className="text-xs text-gray-400">189 sent today</p>
                  </div>
                  <div className="p-4 bg-gray-700/30 rounded-lg text-center border border-gray-600/30">
                    <Sparkles className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <p className="text-sm font-medium">Joy Boost</p>
                    <p className="text-xs text-gray-400">156 sent today</p>
                  </div>
                  <div className="p-4 bg-gray-700/30 rounded-lg text-center border border-gray-600/30">
                    <Gift className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <p className="text-sm font-medium">Surprise</p>
                    <p className="text-xs text-gray-400">134 sent today</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Your Gifts */}
            <Card className="bg-gray-800/50 border-green-400/30">
              <CardHeader>
                <CardTitle className="text-green-400">Your Recent Gifts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-cyan-400 text-black">KK</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">From: @kindness_keeper</p>
                        <p className="text-xs text-gray-400">2 hours ago</p>
                      </div>
                    </div>
                    <Heart className="w-5 h-5 text-red-400" />
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge className="bg-red-400/20 text-red-400 border-red-400/30">Virtual Hug</Badge>
                  </div>
                  <p className="text-sm text-gray-300">
                    "You're doing amazing, even when it doesn't feel like it. Sending you love! 🤗"
                  </p>
                </div>

                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-purple-400 text-black">MM</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">From: @memory_maker</p>
                        <p className="text-xs text-gray-400">1 day ago</p>
                      </div>
                    </div>
                    <Star className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">Memory Share</Badge>
                  </div>
                  <p className="text-sm text-gray-300">
                    "Remember that time we laughed until our stomachs hurt? That joy is still with you."
                  </p>
                </div>

                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-green-400 text-black">A</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">From: Anonymous</p>
                        <p className="text-xs text-gray-400">3 days ago</p>
                      </div>
                    </div>
                    <Sparkles className="w-5 h-5 text-purple-400" />
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge className="bg-purple-400/20 text-purple-400 border-purple-400/30">Encouragement</Badge>
                  </div>
                  <p className="text-sm text-gray-300">
                    "Your story matters. Your voice matters. Keep sharing your light with the world."
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Gift Statistics */}
        <Card className="bg-gray-800/50 border-green-400/30 mt-8">
          <CardHeader>
            <CardTitle className="text-green-400">Community Gift Impact</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <Gift className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-400">2,847</p>
                <p className="text-sm text-gray-400">Gifts sent today</p>
              </div>
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <Heart className="w-8 h-8 text-red-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-red-400">1,234</p>
                <p className="text-sm text-gray-400">Hearts shared</p>
              </div>
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <Star className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-yellow-400">892</p>
                <p className="text-sm text-gray-400">People encouraged</p>
              </div>
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <Sparkles className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-400">567</p>
                <p className="text-sm text-gray-400">Joy moments created</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
