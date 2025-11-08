import Link from "next/link"
import { ArrowLeft, Package, Heart, Star, Send, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function GiftPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mr-4 text-green-400 hover:text-green-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center space-x-3">
            <Package className="w-8 h-8 text-green-400" />
            <h1 className="text-3xl font-bold text-green-400">Send a Gift</h1>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Send Gift */}
          <Card className="bg-gray-800/50 border-green-400/30">
            <CardHeader>
              <CardTitle className="text-green-400">Create Your Gift</CardTitle>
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
                  <Gift className="w-5 h-5 text-purple-400 mb-1" />
                  <span className="text-xs">Surprise</span>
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

          {/* Received Gifts */}
          <Card className="bg-gray-800/50 border-green-400/30">
            <CardHeader>
              <CardTitle className="text-green-400">Your Gifts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-green-200">From: @kindness_keeper</p>
                  <Heart className="w-5 h-5 text-red-400" />
                </div>
                <p className="text-sm mb-2">Virtual Hug</p>
                <p className="text-xs text-gray-300">
                  {"\"You're doing amazing, even when it doesn't feel like it. Sending you love! 🤗\""}
                </p>
              </div>

              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-green-200">From: @memory_maker</p>
                  <Star className="w-5 h-5 text-yellow-400" />
                </div>
                <p className="text-sm mb-2">Memory Share</p>
                <p className="text-xs text-gray-300">
                  {'"Remember that time we laughed until our stomachs hurt? That joy is still with you."'}
                </p>
              </div>

              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-green-200">From: @anonymous</p>
                  <Gift className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-sm mb-2">Encouragement</p>
                <p className="text-xs text-gray-300">
                  {'"Your story matters. Your voice matters. Keep sharing your light with the world."'}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
