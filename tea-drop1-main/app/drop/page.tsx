import Link from "next/link"
import { ArrowLeft, Droplet, Send, ImageIcon, Mic, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function DropPage() {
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
            <Droplet className="w-8 h-8 text-cyan-400" />
            <h1 className="text-3xl font-bold text-cyan-400">Drop Your Story</h1>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Create Drop */}
          <Card className="bg-gray-800/50 border-cyan-400/30">
            <CardHeader>
              <CardTitle className="text-cyan-400">Share Your Drop</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="What's your story? Share your thoughts, experiences, or secrets..."
                className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400 min-h-32"
              />
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/20 bg-transparent"
                >
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Photo
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/20 bg-transparent"
                >
                  <Mic className="w-4 h-4 mr-2" />
                  Voice
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/20 bg-transparent"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  Location
                </Button>
              </div>
              <Button className="w-full bg-cyan-400 hover:bg-cyan-500 text-black">
                <Send className="w-4 h-4 mr-2" />
                Drop It
              </Button>
            </CardContent>
          </Card>

          {/* Recent Drops */}
          <Card className="bg-gray-800/50 border-cyan-400/30">
            <CardHeader>
              <CardTitle className="text-cyan-400">Recent Drops</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <p className="text-sm text-gray-300 mb-2">Anonymous • 2 hours ago</p>
                <p>Sometimes the best conversations happen at 3 AM when the world is quiet...</p>
              </div>
              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <p className="text-sm text-gray-300 mb-2">Anonymous • 5 hours ago</p>
                <p>Found an old letter today that changed everything I thought I knew...</p>
              </div>
              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <p className="text-sm text-gray-300 mb-2">Anonymous • 1 day ago</p>
                <p>The coffee shop on 5th street holds more memories than my photo album...</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
