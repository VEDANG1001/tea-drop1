import Link from "next/link"
import { ArrowLeft, Lock, Send, Users, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function WhisperPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mr-4 text-orange-400 hover:text-orange-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center space-x-3">
            <Lock className="w-8 h-8 text-orange-400" />
            <h1 className="text-3xl font-bold text-orange-400">Private Whispers</h1>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Create Whisper */}
          <Card className="bg-gray-800/50 border-orange-400/30">
            <CardHeader>
              <CardTitle className="text-orange-400">Send a Private Whisper</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="recipient" className="text-sm text-orange-200">
                  To (username or email)
                </Label>
                <Input
                  id="recipient"
                  placeholder="Enter recipient..."
                  className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400"
                />
              </div>
              <Textarea
                placeholder="Your private message... This will be encrypted and only visible to the recipient."
                className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400 min-h-32"
              />
              <div className="flex items-center space-x-4">
                <Button
                  size="sm"
                  variant="outline"
                  className="border-orange-400/50 text-orange-400 hover:bg-orange-400/20 bg-transparent"
                >
                  <EyeOff className="w-4 h-4 mr-2" />
                  Self-Destruct
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-orange-400/50 text-orange-400 hover:bg-orange-400/20 bg-transparent"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Group Whisper
                </Button>
              </div>
              <Button className="w-full bg-orange-400 hover:bg-orange-500 text-black">
                <Send className="w-4 h-4 mr-2" />
                Send Whisper
              </Button>
            </CardContent>
          </Card>

          {/* Received Whispers */}
          <Card className="bg-gray-800/50 border-orange-400/30">
            <CardHeader>
              <CardTitle className="text-orange-400">Your Whispers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-orange-200">From: @midnight_soul</p>
                  <Eye className="w-4 h-4 text-orange-400" />
                </div>
                <p className="text-sm">Click to reveal encrypted message...</p>
              </div>
              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-orange-200">From: @secret_keeper</p>
                  <EyeOff className="w-4 h-4 text-red-400" />
                </div>
                <p className="text-sm text-red-300">Self-destructed • 2 hours ago</p>
              </div>
              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-orange-200">From: @anonymous</p>
                  <Eye className="w-4 h-4 text-orange-400" />
                </div>
                <p>Thank you for listening. Your words meant everything to me...</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
