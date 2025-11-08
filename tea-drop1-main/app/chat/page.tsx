import Link from "next/link"
import { ArrowLeft, MessageCircle, Send, Search, MoreVertical, Phone, Video } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function ChatPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mr-4 text-blue-400 hover:text-blue-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center space-x-3">
            <MessageCircle className="w-8 h-8 text-blue-400" />
            <h1 className="text-3xl font-bold text-blue-400">Messages</h1>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
          {/* Chat List */}
          <Card className="bg-gray-800/50 border-blue-400/30">
            <CardHeader>
              <CardTitle className="text-blue-400">Conversations</CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search conversations..."
                  className="pl-10 bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400"
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-96">
                <div className="space-y-2 p-4">
                  <div className="flex items-center space-x-3 p-3 bg-blue-400/10 rounded-lg cursor-pointer">
                    <Avatar>
                      <AvatarFallback className="bg-cyan-400 text-black">MS</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium">@midnight_soul</p>
                      <p className="text-sm text-gray-400">Thank you for listening...</p>
                    </div>
                    <div className="text-xs text-gray-400">2m</div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 hover:bg-gray-700/30 rounded-lg cursor-pointer">
                    <Avatar>
                      <AvatarFallback className="bg-pink-400 text-black">SK</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium">@secret_keeper</p>
                      <p className="text-sm text-gray-400">Your words meant everything...</p>
                    </div>
                    <div className="text-xs text-gray-400">1h</div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 hover:bg-gray-700/30 rounded-lg cursor-pointer">
                    <Avatar>
                      <AvatarFallback className="bg-green-400 text-black">KK</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium">@kindness_keeper</p>
                      <p className="text-sm text-gray-400">Sending you love! 🤗</p>
                    </div>
                    <div className="text-xs text-gray-400">3h</div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 hover:bg-gray-700/30 rounded-lg cursor-pointer">
                    <Avatar>
                      <AvatarFallback className="bg-orange-400 text-black">A</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium">Anonymous</p>
                      <p className="text-sm text-gray-400">Can we talk?</p>
                    </div>
                    <div className="text-xs text-gray-400">1d</div>
                  </div>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Chat Window */}
          <div className="md:col-span-2">
            <Card className="bg-gray-800/50 border-blue-400/30 h-full flex flex-col">
              {/* Chat Header */}
              <CardHeader className="border-b border-gray-700/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarFallback className="bg-cyan-400 text-black">MS</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">@midnight_soul</p>
                      <p className="text-sm text-green-400">Online</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="ghost" className="text-blue-400">
                      <Phone className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-blue-400">
                      <Video className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-gray-400">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 p-4">
                <ScrollArea className="h-96">
                  <div className="space-y-4">
                    <div className="flex justify-start">
                      <div className="bg-gray-700/50 rounded-lg p-3 max-w-xs">
                        <p className="text-sm">
                          Hey, I saw your drop about midnight thoughts. Really resonated with me.
                        </p>
                        <p className="text-xs text-gray-400 mt-1">10:30 PM</p>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <div className="bg-blue-400/20 rounded-lg p-3 max-w-xs">
                        <p className="text-sm">Thank you for reaching out. Sometimes we all need someone to listen.</p>
                        <p className="text-xs text-gray-400 mt-1">10:32 PM</p>
                      </div>
                    </div>

                    <div className="flex justify-start">
                      <div className="bg-gray-700/50 rounded-lg p-3 max-w-xs">
                        <p className="text-sm">Exactly. The world feels different at 3 AM, doesn't it?</p>
                        <p className="text-xs text-gray-400 mt-1">10:35 PM</p>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <div className="bg-blue-400/20 rounded-lg p-3 max-w-xs">
                        <p className="text-sm">It does. That's when the real conversations happen.</p>
                        <p className="text-xs text-gray-400 mt-1">10:37 PM</p>
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </CardContent>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-700/50">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Type your message..."
                    className="flex-1 bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-400"
                  />
                  <Button className="bg-blue-400 hover:bg-blue-500 text-black">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
