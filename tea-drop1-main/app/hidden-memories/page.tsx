import Link from "next/link"
import { ArrowLeft, Archive, Heart, Lock, Calendar, MapPin, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

export default function HiddenMemoriesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mr-4 text-red-400 hover:text-red-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center space-x-3">
            <Archive className="w-8 h-8 text-red-400" />
            <h1 className="text-3xl font-bold text-red-400">Hidden Memories</h1>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Share Memory */}
          <Card className="bg-gray-800/50 border-red-400/30">
            <CardHeader>
              <CardTitle className="text-red-400">Preserve a Memory</CardTitle>
              <p className="text-sm text-gray-400">
                Some memories are too precious to forget, too personal to share openly
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Memory title (optional)..."
                className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400"
              />
              <Textarea
                placeholder="Describe your hidden memory... What made this moment special? Who was there? How did it feel?"
                className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400 min-h-32"
              />
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-red-400" />
                  <Input
                    placeholder="When did this happen?"
                    className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400 text-sm"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-red-400" />
                  <Input
                    placeholder="Where were you?"
                    className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400 text-sm"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className="bg-red-400/20 text-red-400 border-red-400/30">Private</Badge>
                <Badge className="bg-purple-400/20 text-purple-400 border-purple-400/30">Anonymous</Badge>
                <Badge className="bg-gray-400/20 text-gray-400 border-gray-400/30">Encrypted</Badge>
              </div>
              <Button className="w-full bg-red-400 hover:bg-red-500 text-black">
                <Archive className="w-4 h-4 mr-2" />
                Preserve Memory
              </Button>
            </CardContent>
          </Card>

          {/* Memory Vault */}
          <Card className="bg-gray-800/50 border-red-400/30">
            <CardHeader>
              <CardTitle className="text-red-400">Memory Vault</CardTitle>
              <p className="text-sm text-gray-400">Anonymous memories shared by the community</p>
            </CardHeader>
            <CardContent className="space-y-4 max-h-96 overflow-y-auto">
              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Lock className="w-4 h-4 text-red-400" />
                    <span className="text-sm text-red-200">Anonymous • Summer 2019</span>
                  </div>
                  <Heart className="w-4 h-4 text-red-400" />
                </div>
                <h4 className="font-medium text-red-300 mb-2">The Last Dance</h4>
                <p className="text-sm">
                  My grandmother taught me to waltz in her living room the week before she passed. She hummed the melody
                  because her old radio was broken. I can still hear her voice...
                </p>
                <div className="flex items-center space-x-2 mt-2">
                  <MapPin className="w-3 h-3 text-gray-400" />
                  <span className="text-xs text-gray-400">Her living room</span>
                </div>
              </div>

              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Lock className="w-4 h-4 text-red-400" />
                    <span className="text-sm text-red-200">Anonymous • December 2020</span>
                  </div>
                  <Heart className="w-4 h-4 text-red-400" />
                </div>
                <h4 className="font-medium text-red-300 mb-2">First Snow</h4>
                <p className="text-sm">
                  Watching my daughter see snow for the first time. She tried to catch every flake with her tiny hands,
                  laughing like it was magic. Maybe it was...
                </p>
                <div className="flex items-center space-x-2 mt-2">
                  <MapPin className="w-3 h-3 text-gray-400" />
                  <span className="text-xs text-gray-400">Our backyard</span>
                </div>
              </div>

              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Lock className="w-4 h-4 text-red-400" />
                    <span className="text-sm text-red-200">Anonymous • August 2018</span>
                  </div>
                  <Heart className="w-4 h-4 text-red-400" />
                </div>
                <h4 className="font-medium text-red-300 mb-2">The Letter</h4>
                <p className="text-sm">
                  Found a love letter my dad wrote to my mom in 1987, hidden in an old book. Reading their young love
                  story made me understand them differently...
                </p>
                <div className="flex items-center space-x-2 mt-2">
                  <MapPin className="w-3 h-3 text-gray-400" />
                  <span className="text-xs text-gray-400">Mom's bookshelf</span>
                </div>
              </div>

              <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Lock className="w-4 h-4 text-red-400" />
                    <span className="text-sm text-red-200">Anonymous • March 2021</span>
                  </div>
                  <Heart className="w-4 h-4 text-red-400" />
                </div>
                <h4 className="font-medium text-red-300 mb-2">Midnight Call</h4>
                <p className="text-sm">
                  My best friend called at 3 AM just to tell me she was proud of me. No reason, no occasion. Sometimes
                  the smallest gestures leave the biggest marks...
                </p>
                <div className="flex items-center space-x-2 mt-2">
                  <MapPin className="w-3 h-3 text-gray-400" />
                  <span className="text-xs text-gray-400">My bedroom</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Memory Categories */}
        <Card className="bg-gray-800/50 border-red-400/30 mt-8">
          <CardHeader>
            <CardTitle className="text-red-400">Memory Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <Button
                variant="outline"
                className="border-red-400/50 text-red-400 hover:bg-red-400/20 bg-transparent h-20 flex flex-col items-center justify-center"
              >
                <Heart className="w-6 h-6 mb-2" />
                <span className="text-sm">Love & Family</span>
              </Button>
              <Button
                variant="outline"
                className="border-red-400/50 text-red-400 hover:bg-red-400/20 bg-transparent h-20 flex flex-col items-center justify-center"
              >
                <Camera className="w-6 h-6 mb-2" />
                <span className="text-sm">Childhood</span>
              </Button>
              <Button
                variant="outline"
                className="border-red-400/50 text-red-400 hover:bg-red-400/20 bg-transparent h-20 flex flex-col items-center justify-center"
              >
                <Archive className="w-6 h-6 mb-2" />
                <span className="text-sm">Lost Moments</span>
              </Button>
              <Button
                variant="outline"
                className="border-red-400/50 text-red-400 hover:bg-red-400/20 bg-transparent h-20 flex flex-col items-center justify-center"
              >
                <Calendar className="w-6 h-6 mb-2" />
                <span className="text-sm">Milestones</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
