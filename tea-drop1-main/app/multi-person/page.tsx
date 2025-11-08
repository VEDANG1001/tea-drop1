import Link from "next/link"
import { ArrowLeft, Users, Plus, MessageCircle, Video, Mic } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"

export default function MultiPersonPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <Link href="/">
              <Button variant="ghost" size="sm" className="mr-4 text-indigo-400 hover:text-indigo-300">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="flex items-center space-x-3">
              <Users className="w-8 h-8 text-indigo-400" />
              <h1 className="text-3xl font-bold text-indigo-400">Group Spaces</h1>
            </div>
          </div>
          <Button className="bg-indigo-400 hover:bg-indigo-500 text-black">
            <Plus className="w-4 h-4 mr-2" />
            Create Group
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Create/Join Groups */}
          <Card className="bg-gray-800/50 border-indigo-400/30">
            <CardHeader>
              <CardTitle className="text-indigo-400">Start a Group</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Group name..."
                className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400"
              />
              <Textarea
                placeholder="What's this group about?"
                className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400"
              />
              <div className="space-y-2">
                <p className="text-sm text-gray-300">Group Type</p>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    className="border-indigo-400/50 text-indigo-400 hover:bg-indigo-400/20 bg-transparent text-xs"
                  >
                    Open Circle
                  </Button>
                  <Button
                    variant="outline"
                    className="border-indigo-400/50 text-indigo-400 hover:bg-indigo-400/20 bg-transparent text-xs"
                  >
                    Private Space
                  </Button>
                  <Button
                    variant="outline"
                    className="border-indigo-400/50 text-indigo-400 hover:bg-indigo-400/20 bg-transparent text-xs"
                  >
                    Support Group
                  </Button>
                  <Button
                    variant="outline"
                    className="border-indigo-400/50 text-indigo-400 hover:bg-indigo-400/20 bg-transparent text-xs"
                  >
                    Creative Collab
                  </Button>
                </div>
              </div>
              <Button className="w-full bg-indigo-400 hover:bg-indigo-500 text-black">Create Group</Button>
            </CardContent>
          </Card>

          {/* Active Groups */}
          <div className="md:col-span-2 space-y-6">
            <Card className="bg-gray-800/50 border-indigo-400/30">
              <CardHeader>
                <CardTitle className="text-indigo-400">Your Groups</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-cyan-400/20 rounded-full flex items-center justify-center">
                        <MessageCircle className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div>
                        <h3 className="font-medium">Midnight Philosophers</h3>
                        <p className="text-sm text-gray-400">12 members • Active now</p>
                      </div>
                    </div>
                    <Badge className="bg-green-400/20 text-green-400 border-green-400/30">Active</Badge>
                  </div>
                  <p className="text-sm text-gray-300 mb-3">
                    Deep conversations about life, existence, and everything in between.
                  </p>
                  <div className="flex items-center space-x-2">
                    <div className="flex -space-x-2">
                      <Avatar className="w-6 h-6 border-2 border-gray-800">
                        <AvatarFallback className="bg-cyan-400 text-black text-xs">A</AvatarFallback>
                      </Avatar>
                      <Avatar className="w-6 h-6 border-2 border-gray-800">
                        <AvatarFallback className="bg-pink-400 text-black text-xs">B</AvatarFallback>
                      </Avatar>
                      <Avatar className="w-6 h-6 border-2 border-gray-800">
                        <AvatarFallback className="bg-green-400 text-black text-xs">C</AvatarFallback>
                      </Avatar>
                    </div>
                    <span className="text-xs text-gray-400">+9 others</span>
                  </div>
                </div>

                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-pink-400/20 rounded-full flex items-center justify-center">
                        <Video className="w-5 h-5 text-pink-400" />
                      </div>
                      <div>
                        <h3 className="font-medium">Creative Souls</h3>
                        <p className="text-sm text-gray-400">8 members • 2 hours ago</p>
                      </div>
                    </div>
                    <Badge className="bg-orange-400/20 text-orange-400 border-orange-400/30">Quiet</Badge>
                  </div>
                  <p className="text-sm text-gray-300 mb-3">
                    Artists, writers, and dreamers sharing their creative journey.
                  </p>
                  <div className="flex items-center space-x-2">
                    <div className="flex -space-x-2">
                      <Avatar className="w-6 h-6 border-2 border-gray-800">
                        <AvatarFallback className="bg-purple-400 text-black text-xs">D</AvatarFallback>
                      </Avatar>
                      <Avatar className="w-6 h-6 border-2 border-gray-800">
                        <AvatarFallback className="bg-orange-400 text-black text-xs">E</AvatarFallback>
                      </Avatar>
                    </div>
                    <span className="text-xs text-gray-400">+6 others</span>
                  </div>
                </div>

                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-400/20 rounded-full flex items-center justify-center">
                        <Mic className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <h3 className="font-medium">Support Circle</h3>
                        <p className="text-sm text-gray-400">15 members • 30 minutes ago</p>
                      </div>
                    </div>
                    <Badge className="bg-blue-400/20 text-blue-400 border-blue-400/30">Supportive</Badge>
                  </div>
                  <p className="text-sm text-gray-300 mb-3">
                    A safe space for sharing struggles and finding strength together.
                  </p>
                  <div className="flex items-center space-x-2">
                    <div className="flex -space-x-2">
                      <Avatar className="w-6 h-6 border-2 border-gray-800">
                        <AvatarFallback className="bg-blue-400 text-black text-xs">F</AvatarFallback>
                      </Avatar>
                      <Avatar className="w-6 h-6 border-2 border-gray-800">
                        <AvatarFallback className="bg-red-400 text-black text-xs">G</AvatarFallback>
                      </Avatar>
                      <Avatar className="w-6 h-6 border-2 border-gray-800">
                        <AvatarFallback className="bg-yellow-400 text-black text-xs">H</AvatarFallback>
                      </Avatar>
                    </div>
                    <span className="text-xs text-gray-400">+12 others</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Discover Groups */}
            <Card className="bg-gray-800/50 border-indigo-400/30">
              <CardHeader>
                <CardTitle className="text-indigo-400">Discover Groups</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-medium">Night Owls United</h3>
                      <p className="text-sm text-gray-400">23 members • Very Active</p>
                    </div>
                    <Button size="sm" className="bg-indigo-400 hover:bg-indigo-500 text-black">
                      Join
                    </Button>
                  </div>
                  <p className="text-sm text-gray-300">For those who find magic in the late hours and quiet moments.</p>
                </div>

                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-medium">Anonymous Storytellers</h3>
                      <p className="text-sm text-gray-400">31 members • Active</p>
                    </div>
                    <Button size="sm" className="bg-indigo-400 hover:bg-indigo-500 text-black">
                      Join
                    </Button>
                  </div>
                  <p className="text-sm text-gray-300">
                    Share your stories without judgment in this welcoming community.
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
