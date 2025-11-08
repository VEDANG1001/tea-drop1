import Link from "next/link"
import { ArrowLeft, Camera, Video, Mic, Play, Upload, Download, Heart, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"

export default function CameraPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <Link href="/">
              <Button variant="ghost" size="sm" className="mr-4 text-blue-400 hover:text-blue-300">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="flex items-center space-x-3">
              <Camera className="w-8 h-8 text-blue-400" />
              <h1 className="text-3xl font-bold text-blue-400">Capture Studio</h1>
            </div>
          </div>
          <Button className="bg-blue-400 hover:bg-blue-500 text-black">
            <Upload className="w-4 h-4 mr-2" />
            Upload Media
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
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
              <div className="flex items-center space-x-2">
                <Badge className="bg-blue-400/20 text-blue-400 border-blue-400/30">Public</Badge>
                <Badge className="bg-gray-400/20 text-gray-400 border-gray-400/30">Anonymous</Badge>
              </div>
              <Button className="w-full bg-blue-400 hover:bg-blue-500 text-black">Share Capture</Button>
            </CardContent>
          </Card>

          {/* Live Captures & Gallery */}
          <div className="md:col-span-2 space-y-6">
            {/* Trending Captures */}
            <Card className="bg-gray-800/50 border-blue-400/30">
              <CardHeader>
                <CardTitle className="text-blue-400">Trending Captures</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                    <div className="bg-black/30 h-32 rounded-lg flex items-center justify-center mb-3">
                      <Play className="w-8 h-8 text-blue-400" />
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium">Midnight City</p>
                      <div className="flex items-center space-x-1">
                        <Eye className="w-4 h-4 text-gray-400" />
                        <span className="text-xs text-gray-400">1.2k</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-400">Video • 2 hours ago</p>
                  </div>

                  <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                    <div className="bg-black/30 h-32 rounded-lg flex items-center justify-center mb-3">
                      <Camera className="w-8 h-8 text-blue-400" />
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium">Golden Hour</p>
                      <div className="flex items-center space-x-1">
                        <Heart className="w-4 h-4 text-red-400" />
                        <span className="text-xs text-gray-400">847</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-400">Photo • 4 hours ago</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Captures */}
            <Card className="bg-gray-800/50 border-blue-400/30">
              <CardHeader>
                <CardTitle className="text-blue-400">Recent Community Captures</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 max-h-64 overflow-y-auto">
                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-300">Video • @night_photographer • 30 minutes ago</p>
                    <Button size="sm" variant="ghost" className="text-blue-400">
                      <Play className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="bg-black/30 h-32 rounded-lg flex items-center justify-center mb-2">
                    <Play className="w-8 h-8 text-blue-400" />
                  </div>
                  <p className="text-sm">Sunset from my window - sometimes the simple moments are the most beautiful</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center space-x-1">
                      <Heart className="w-4 h-4 text-red-400" />
                      <span className="text-xs text-gray-400">234</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4 text-gray-400" />
                      <span className="text-xs text-gray-400">1.1k</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-300">Photo • @street_artist • 2 hours ago</p>
                    <Button size="sm" variant="ghost" className="text-blue-400">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="bg-black/30 h-32 rounded-lg flex items-center justify-center mb-2">
                    <Camera className="w-8 h-8 text-blue-400" />
                  </div>
                  <p className="text-sm">Found this old book in a coffee shop - the stories we stumble upon</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center space-x-1">
                      <Heart className="w-4 h-4 text-red-400" />
                      <span className="text-xs text-gray-400">156</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4 text-gray-400" />
                      <span className="text-xs text-gray-400">892</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-300">Audio • @voice_of_night • 5 hours ago</p>
                    <Button size="sm" variant="ghost" className="text-blue-400">
                      <Play className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="bg-black/30 h-32 rounded-lg flex items-center justify-center mb-2">
                    <Mic className="w-8 h-8 text-blue-400" />
                  </div>
                  <p className="text-sm">Rain sounds from my balcony at 3 AM - nature's lullaby</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center space-x-1">
                      <Heart className="w-4 h-4 text-red-400" />
                      <span className="text-xs text-gray-400">89</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4 text-gray-400" />
                      <span className="text-xs text-gray-400">445</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Capture Statistics */}
        <Card className="bg-gray-800/50 border-blue-400/30 mt-8">
          <CardHeader>
            <CardTitle className="text-blue-400">Capture Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <Video className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-400">1,847</p>
                <p className="text-sm text-gray-400">Videos shared</p>
              </div>
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <Camera className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-cyan-400">3,234</p>
                <p className="text-sm text-gray-400">Photos captured</p>
              </div>
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <Mic className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-400">892</p>
                <p className="text-sm text-gray-400">Audio recordings</p>
              </div>
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <Heart className="w-8 h-8 text-red-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-red-400">12.5k</p>
                <p className="text-sm text-gray-400">Total reactions</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
