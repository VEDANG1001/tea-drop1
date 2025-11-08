import Link from "next/link"
import { ArrowLeft, Users, UserPlus, Crown, Heart, MessageCircle, Gift, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function UsersPage() {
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
              <h1 className="text-3xl font-bold text-indigo-400">Community</h1>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Find community members..."
              className="pl-10 bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-400 w-64"
            />
          </div>
        </div>

        <Tabs defaultValue="active" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gray-800/50">
            <TabsTrigger
              value="active"
              className="data-[state=active]:bg-indigo-400/20 data-[state=active]:text-indigo-400"
            >
              🟢 Active
            </TabsTrigger>
            <TabsTrigger
              value="contributors"
              className="data-[state=active]:bg-purple-400/20 data-[state=active]:text-purple-400"
            >
              ⭐ Top Contributors
            </TabsTrigger>
            <TabsTrigger value="new" className="data-[state=active]:bg-green-400/20 data-[state=active]:text-green-400">
              🆕 New Members
            </TabsTrigger>
            <TabsTrigger
              value="connections"
              className="data-[state=active]:bg-blue-400/20 data-[state=active]:text-blue-400"
            >
              🤝 Connections
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Active Users */}
              <Card className="bg-gray-800/50 border-indigo-400/30">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-cyan-400 text-black">MS</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-medium">@midnight_soul</h3>
                      <p className="text-sm text-gray-400">Online now</p>
                    </div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <p className="text-sm text-gray-300 mb-4">
                    "Sharing stories under starlight, finding connection in the quiet hours"
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-4 text-xs text-gray-400">
                      <span>47 drops</span>
                      <span>23 confessions</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="ghost" className="text-indigo-400">
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-green-400">
                        <Gift className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-indigo-400/30">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-pink-400 text-black">SK</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-medium">@secret_keeper</h3>
                      <p className="text-sm text-gray-400">Active 5 min ago</p>
                    </div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  </div>
                  <p className="text-sm text-gray-300 mb-4">"Guardian of whispered truths and hidden dreams"</p>
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-4 text-xs text-gray-400">
                      <span>89 whispers</span>
                      <span>34 gifts</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="ghost" className="text-indigo-400">
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-green-400">
                        <Gift className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-indigo-400/30">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-green-400 text-black">KK</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-medium">@kindness_keeper</h3>
                      <p className="text-sm text-gray-400">Online now</p>
                    </div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <p className="text-sm text-gray-300 mb-4">
                    "Spreading love and light through anonymous acts of kindness"
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-4 text-xs text-gray-400">
                      <span>156 gifts</span>
                      <span>78 hugs</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="ghost" className="text-indigo-400">
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-green-400">
                        <Gift className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-indigo-400/30">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-purple-400 text-black">CS</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-medium">@creative_soul</h3>
                      <p className="text-sm text-gray-400">Active 2 min ago</p>
                    </div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <p className="text-sm text-gray-300 mb-4">"Artist, dreamer, and collector of beautiful moments"</p>
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-4 text-xs text-gray-400">
                      <span>23 collabs</span>
                      <span>67 captures</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="ghost" className="text-indigo-400">
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-green-400">
                        <Gift className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-indigo-400/30">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-orange-400 text-black">NO</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-medium">@night_owl</h3>
                      <p className="text-sm text-gray-400">Online now</p>
                    </div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <p className="text-sm text-gray-300 mb-4">
                    "Finding magic in the midnight hours and quiet contemplation"
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-4 text-xs text-gray-400">
                      <span>92 drops</span>
                      <span>45 memories</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="ghost" className="text-indigo-400">
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-green-400">
                        <Gift className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-indigo-400/30">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-blue-400 text-black">WW</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-medium">@word_weaver</h3>
                      <p className="text-sm text-gray-400">Active 10 min ago</p>
                    </div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  </div>
                  <p className="text-sm text-gray-300 mb-4">"Crafting stories from the threads of human experience"</p>
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-4 text-xs text-gray-400">
                      <span>134 stories</span>
                      <span>56 collabs</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="ghost" className="text-indigo-400">
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-green-400">
                        <Gift className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="contributors" className="space-y-6">
            <Card className="bg-gray-800/50 border-purple-400/30">
              <CardHeader>
                <CardTitle className="text-purple-400 flex items-center">
                  <Crown className="w-5 h-5 mr-2" />
                  Top Contributors This Month
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-yellow-400/10 to-orange-400/10 rounded-lg border border-yellow-400/30">
                  <div className="flex items-center space-x-3">
                    <Crown className="w-6 h-6 text-yellow-400" />
                    <span className="text-2xl font-bold text-yellow-400">#1</span>
                  </div>
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-yellow-400 text-black">MS</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-medium">@midnight_soul</h3>
                    <p className="text-sm text-gray-400">247 contributions • 1.2k hearts received</p>
                  </div>
                  <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">Legend</Badge>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl font-bold text-gray-400">#2</span>
                  </div>
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-green-400 text-black">KK</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-medium">@kindness_keeper</h3>
                    <p className="text-sm text-gray-400">189 contributions • 892 hearts received</p>
                  </div>
                  <Badge className="bg-green-400/20 text-green-400 border-green-400/30">Helper</Badge>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl font-bold text-gray-400">#3</span>
                  </div>
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-purple-400 text-black">CS</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-medium">@creative_soul</h3>
                    <p className="text-sm text-gray-400">156 contributions • 734 hearts received</p>
                  </div>
                  <Badge className="bg-purple-400/20 text-purple-400 border-purple-400/30">Artist</Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="new" className="space-y-6">
            <Card className="bg-gray-800/50 border-green-400/30">
              <CardHeader>
                <CardTitle className="text-green-400 flex items-center">
                  <UserPlus className="w-5 h-5 mr-2" />
                  Welcome New Members
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center space-x-4 mb-2">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-teal-400 text-black">DW</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-medium">@dream_walker</h3>
                      <p className="text-sm text-gray-400">Joined 2 hours ago</p>
                    </div>
                    <Badge className="bg-green-400/20 text-green-400 border-green-400/30">New</Badge>
                  </div>
                  <p className="text-sm text-gray-300">
                    "Just discovered this beautiful community. Looking forward to sharing and connecting with kindred
                    spirits."
                  </p>
                </div>

                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center space-x-4 mb-2">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-rose-400 text-black">QS</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-medium">@quiet_storm</h3>
                      <p className="text-sm text-gray-400">Joined 1 day ago</p>
                    </div>
                    <Badge className="bg-green-400/20 text-green-400 border-green-400/30">New</Badge>
                  </div>
                  <p className="text-sm text-gray-300">
                    "Finally found a place where silence speaks louder than words."
                  </p>
                </div>

                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center space-x-4 mb-2">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-amber-400 text-black">SL</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-medium">@starlight</h3>
                      <p className="text-sm text-gray-400">Joined 3 days ago</p>
                    </div>
                    <Badge className="bg-green-400/20 text-green-400 border-green-400/30">New</Badge>
                  </div>
                  <p className="text-sm text-gray-300">"Collector of midnight thoughts and dawn revelations."</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="connections" className="space-y-6">
            <Card className="bg-gray-800/50 border-blue-400/30">
              <CardHeader>
                <CardTitle className="text-blue-400">Your Connections</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-cyan-400 text-black">MS</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-medium">@midnight_soul</h3>
                        <p className="text-sm text-gray-400">Connected 2 weeks ago</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="ghost" className="text-blue-400">
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-green-400">
                        <Gift className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-300">Last interaction: Shared a midnight confession</p>
                </div>

                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-green-400 text-black">KK</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-medium">@kindness_keeper</h3>
                        <p className="text-sm text-gray-400">Connected 1 week ago</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="ghost" className="text-blue-400">
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-green-400">
                        <Gift className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-300">Last interaction: Sent you a virtual hug</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Community Statistics */}
        <Card className="bg-gray-800/50 border-indigo-400/30 mt-8">
          <CardHeader>
            <CardTitle className="text-indigo-400">Community Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <Users className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-indigo-400">3,456</p>
                <p className="text-sm text-gray-400">Total members</p>
              </div>
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <div className="w-3 h-3 bg-green-400 rounded-full mx-auto mb-2"></div>
                <p className="text-2xl font-bold text-green-400">247</p>
                <p className="text-sm text-gray-400">Online now</p>
              </div>
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <Heart className="w-8 h-8 text-red-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-red-400">12.3k</p>
                <p className="text-sm text-gray-400">Hearts shared today</p>
              </div>
              <div className="p-4 bg-gray-700/20 rounded-lg">
                <MessageCircle className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-400">8.9k</p>
                <p className="text-sm text-gray-400">Messages exchanged</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
