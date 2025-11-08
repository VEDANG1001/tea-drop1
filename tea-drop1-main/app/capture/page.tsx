import Link from "next/link"
import { ArrowLeft, Video, Camera, Mic, Play, Upload, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

export default function CapturePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mr-4 text-blue-400 hover:text-blue-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center space-x-3">
            <Video className="w-8 h-8 text-blue-400" />
            <h1 className="text-3xl font-bold text-blue-400">Capture Moments</h1>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Capture Tools */}
          <Card className="bg-gray-800/50 border-blue-400/30">
            <CardHeader>
              <CardTitle className="text-blue-400">Create Your Capture</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Button className="h-20 bg-gray-700/30 border border-blue-400/50 hover:bg-gray-600/40 flex flex-col items-center justify-center">
                  <Video className="w-6 h-6 text-blue-400 mb-2" />
                  <span className="text-sm">Record Video</span>
                </Button>
                <Button className="h-20 bg-gray-700/30 border border-blue-400/50 hover:bg-gray-600/40 flex flex-col items-center justify-center">
                  <Camera className="w-6 h-6 text-blue-400 mb-2" />
                  <span className="text-sm">Take Photo</span>
                </Button>
                <Button className="h-20 bg-gray-700/30 border border-blue-400/50 hover:bg-gray-600/40 flex flex-col items-center justify-center">
                  <Mic className="w-6 h-6 text-blue-400 mb-2" />
                  <span className="text-sm">Voice Note</span>
                </Button>
                <Button className="h-20 bg-gray-700/30 border border-blue-400/50 hover:bg-gray-600/40 flex flex-col items-center justify-center">
                  <Upload className="w-6 h-6 text-blue-400 mb-2" />
                  <span className="text-sm">Upload File</span>
                </Button>
              </div>
              <Textarea
                placeholder="Add a caption or story to your capture..."
                className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400"
              />
              <Button className="w-full bg-blue-400 hover:bg-blue-500 text-black">Share Capture</Button>
            </CardContent>
          </Card>

          {/* Recent Captures */}
          <Card className="bg-gray-800/50 border-blue-400/30">
            <CardHeader>
              <CardTitle className="text-blue-400">Recent Captures</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-300">Video • 30 minutes ago</p>
                  <Button size="sm" variant="ghost" className="text-blue-400">
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
                <div className="bg-black/30 h-32 rounded-lg flex items-center justify-center mb-2">
                  <Play className="w-8 h-8 text-blue-400" />
                </div>
                <p className="text-sm">Sunset from my window - sometimes the simple moments are the most beautiful</p>
              </div>
              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-300">Photo • 2 hours ago</p>
                  <Button size="sm" variant="ghost" className="text-blue-400">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
                <div className="bg-black/30 h-32 rounded-lg flex items-center justify-center mb-2">
                  <Camera className="w-8 h-8 text-blue-400" />
                </div>
                <p className="text-sm">Found this old book in a coffee shop - the stories we stumble upon</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
