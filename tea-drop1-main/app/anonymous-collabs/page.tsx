import Link from "next/link"
import { ArrowLeft, Users, Plus, Lightbulb, Palette, Music, Code } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function AnonymousCollabsPage() {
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
              <Users className="w-8 h-8 text-blue-400" />
              <h1 className="text-3xl font-bold text-blue-400">Anonymous Collabs</h1>
            </div>
          </div>
          <Button className="bg-blue-400 hover:bg-blue-500 text-black">
            <Plus className="w-4 h-4 mr-2" />
            Start Collab
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Create Collaboration */}
          <Card className="bg-gray-800/50 border-blue-400/30">
            <CardHeader>
              <CardTitle className="text-blue-400">Start a Collaboration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Project title..."
                className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400"
              />
              <Textarea
                placeholder="Describe your creative project idea..."
                className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400"
              />
              <div className="space-y-2">
                <p className="text-sm text-blue-300">Collaboration Type</p>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    className="border-blue-400/50 text-blue-400 hover:bg-blue-400/20 bg-transparent text-xs"
                  >
                    <Palette className="w-3 h-3 mr-1" />
                    Art
                  </Button>
                  <Button
                    variant="outline"
                    className="border-blue-400/50 text-blue-400 hover:bg-blue-400/20 bg-transparent text-xs"
                  >
                    <Music className="w-3 h-3 mr-1" />
                    Music
                  </Button>
                  <Button
                    variant="outline"
                    className="border-blue-400/50 text-blue-400 hover:bg-blue-400/20 bg-transparent text-xs"
                  >
                    <Code className="w-3 h-3 mr-1" />
                    Code
                  </Button>
                  <Button
                    variant="outline"
                    className="border-blue-400/50 text-blue-400 hover:bg-blue-400/20 bg-transparent text-xs"
                  >
                    <Lightbulb className="w-3 h-3 mr-1" />
                    Ideas
                  </Button>
                </div>
              </div>
              <Button className="w-full bg-blue-400 hover:bg-blue-500 text-black">Create Collaboration</Button>
            </CardContent>
          </Card>

          {/* Active Collaborations */}
          <div className="md:col-span-2 space-y-6">
            <Card className="bg-gray-800/50 border-blue-400/30">
              <CardHeader>
                <CardTitle className="text-blue-400">Active Collaborations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-400/20 rounded-full flex items-center justify-center">
                        <Palette className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <h3 className="font-medium">Midnight Canvas</h3>
                        <p className="text-sm text-gray-400">Digital art collaboration • 5 contributors</p>
                      </div>
                    </div>
                    <Badge className="bg-green-400/20 text-green-400 border-green-400/30">Active</Badge>
                  </div>
                  <p className="text-sm text-gray-300 mb-3">
                    Creating a collaborative digital artwork where each person adds their piece to the story...
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">Started 2 days ago</span>
                    <Button size="sm" className="bg-purple-400 hover:bg-purple-500 text-black">
                      Join
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-cyan-400/20 rounded-full flex items-center justify-center">
                        <Music className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div>
                        <h3 className="font-medium">Anonymous Symphony</h3>
                        <p className="text-sm text-gray-400">Music composition • 8 contributors</p>
                      </div>
                    </div>
                    <Badge className="bg-orange-400/20 text-orange-400 border-orange-400/30">In Progress</Badge>
                  </div>
                  <p className="text-sm text-gray-300 mb-3">
                    Building a song together, one instrument at a time. Each contributor adds their musical voice...
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">Started 1 week ago</span>
                    <Button size="sm" className="bg-cyan-400 hover:bg-cyan-500 text-black">
                      Contribute
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-400/20 rounded-full flex items-center justify-center">
                        <Lightbulb className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <h3 className="font-medium">Future Visions</h3>
                        <p className="text-sm text-gray-400">Idea brainstorm • 12 contributors</p>
                      </div>
                    </div>
                    <Badge className="bg-blue-400/20 text-blue-400 border-blue-400/30">Brainstorming</Badge>
                  </div>
                  <p className="text-sm text-gray-300 mb-3">
                    Collectively imagining what the world could look like in 2050. Anonymous ideas, bold visions...
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">Started 3 days ago</span>
                    <Button size="sm" className="bg-green-400 hover:bg-green-500 text-black">
                      Add Ideas
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Featured Collaborations */}
            <Card className="bg-gray-800/50 border-blue-400/30">
              <CardHeader>
                <CardTitle className="text-blue-400">Featured Collaborations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-medium">Code for Good</h3>
                      <p className="text-sm text-gray-400">Open source project • Looking for contributors</p>
                    </div>
                    <Button size="sm" className="bg-blue-400 hover:bg-blue-500 text-black">
                      Join
                    </Button>
                  </div>
                  <p className="text-sm text-gray-300">
                    Building tools to help mental health awareness. Anonymous coding collaboration.
                  </p>
                </div>

                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-medium">Story Weaving</h3>
                      <p className="text-sm text-gray-400">Creative writing • 15 contributors</p>
                    </div>
                    <Button size="sm" className="bg-blue-400 hover:bg-blue-500 text-black">
                      Write
                    </Button>
                  </div>
                  <p className="text-sm text-gray-300">
                    Each person writes one paragraph. Together we create something beautiful.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
