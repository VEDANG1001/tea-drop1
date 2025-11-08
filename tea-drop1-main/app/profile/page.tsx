import Link from "next/link"
import { ArrowLeft, User, Edit, Settings, Heart, MessageCircle, Camera, Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <Link href="/">
              <Button variant="ghost" size="sm" className="mr-4 text-gray-400 hover:text-gray-300">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="flex items-center space-x-3">
              <User className="w-8 h-8 text-blue-400" />
              <h1 className="text-3xl font-bold text-blue-400">Profile</h1>
            </div>
          </div>
          <Button className="bg-blue-400 hover:bg-blue-500 text-black">
            <Edit className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Profile Info */}
          <Card className="bg-gray-800/50 border-blue-400/30 md:col-span-1">
            <CardContent className="p-6 text-center">
              <Avatar className="w-24 h-24 mx-auto mb-4">
                <AvatarImage src="/placeholder.svg?height=96&width=96" />
                <AvatarFallback className="bg-blue-400 text-black text-2xl">JD</AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-bold mb-2">@midnight_dreamer</h2>
              <p className="text-gray-400 mb-4">Sharing stories under starlight</p>
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-400 mb-4">
                <Calendar className="w-4 h-4" />
                <span>Joined March 2024</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-400 mb-6">
                <MapPin className="w-4 h-4" />
                <span>Somewhere in the cosmos</span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-cyan-400">47</p>
                  <p className="text-sm text-gray-400">Drops</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-pink-400">23</p>
                  <p className="text-sm text-gray-400">Confessions</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-orange-400">12</p>
                  <p className="text-sm text-gray-400">Whispers</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-400">8</p>
                  <p className="text-sm text-gray-400">Gifts</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Activity & Recent Posts */}
          <div className="md:col-span-2 space-y-6">
            {/* Recent Activity */}
            <Card className="bg-gray-800/50 border-gray-600/30">
              <CardHeader>
                <CardTitle className="text-gray-200">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-gray-700/30 rounded-lg">
                  <Heart className="w-5 h-5 text-red-400" />
                  <div>
                    <p className="text-sm">Received a gift from @kindness_keeper</p>
                    <p className="text-xs text-gray-400">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-700/30 rounded-lg">
                  <MessageCircle className="w-5 h-5 text-cyan-400" />
                  <div>
                    <p className="text-sm">Shared a new drop about midnight thoughts</p>
                    <p className="text-xs text-gray-400">5 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-700/30 rounded-lg">
                  <Camera className="w-5 h-5 text-blue-400" />
                  <div>
                    <p className="text-sm">Captured a moment: "City lights at 3 AM"</p>
                    <p className="text-xs text-gray-400">1 day ago</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Badges & Achievements */}
            <Card className="bg-gray-800/50 border-gray-600/30">
              <CardHeader>
                <CardTitle className="text-gray-200">Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-cyan-400/20 text-cyan-400 border-cyan-400/30">Night Owl</Badge>
                  <Badge className="bg-pink-400/20 text-pink-400 border-pink-400/30">Truth Teller</Badge>
                  <Badge className="bg-orange-400/20 text-orange-400 border-orange-400/30">Secret Keeper</Badge>
                  <Badge className="bg-green-400/20 text-green-400 border-green-400/30">Gift Giver</Badge>
                  <Badge className="bg-purple-400/20 text-purple-400 border-purple-400/30">Story Weaver</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Settings Quick Access */}
            <Card className="bg-gray-800/50 border-gray-600/30">
              <CardHeader>
                <CardTitle className="text-gray-200">Quick Settings</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700/30 bg-transparent">
                  <Settings className="w-4 h-4 mr-2" />
                  Privacy
                </Button>
                <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700/30 bg-transparent">
                  <User className="w-4 h-4 mr-2" />
                  Account
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
