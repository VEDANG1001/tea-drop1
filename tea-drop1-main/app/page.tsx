import Link from "next/link"
import {
  Heart,
  Home,
  User,
  MessageCircle,
  Gift,
  Camera,
  TrendingUp,
  Users,
  Droplet,
  Sparkles,
  Lock,
  Video,
  Package,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      {/* Left Sidebar */}
      <div className="fixed left-0 top-0 h-full w-16 bg-black/40 backdrop-blur-sm border-r border-gray-700/50 flex flex-col items-center py-6 space-y-6">
        <Link href="/" className="p-3 rounded-lg bg-orange-500 hover:bg-orange-600 transition-colors">
          <Home className="w-6 h-6" />
        </Link>
        <Link href="/profile" className="p-3 rounded-lg hover:bg-gray-700/50 transition-colors">
          <User className="w-6 h-6" />
        </Link>
        <Link href="/chat" className="p-3 rounded-lg hover:bg-gray-700/50 transition-colors">
          <MessageCircle className="w-6 h-6" />
        </Link>
        <Link href="/gifts" className="p-3 rounded-lg hover:bg-gray-700/50 transition-colors">
          <Gift className="w-6 h-6" />
        </Link>
        <Link href="/camera" className="p-3 rounded-lg hover:bg-gray-700/50 transition-colors">
          <Camera className="w-6 h-6" />
        </Link>
        <Link href="/trending" className="p-3 rounded-lg hover:bg-gray-700/50 transition-colors">
          <TrendingUp className="w-6 h-6" />
        </Link>
        <Link href="/users" className="p-3 rounded-lg hover:bg-gray-700/50 transition-colors">
          <Users className="w-6 h-6" />
        </Link>
      </div>

      {/* Right Sidebar */}
      <div className="fixed right-0 top-0 h-full w-80 bg-black/40 backdrop-blur-sm border-l border-gray-700/50 p-6">
        <h2 className="text-xl font-bold mb-6">Suggested Drops</h2>
        <div className="space-y-4">
          <Link
            href="/midnight-confessions"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700/30 transition-colors"
          >
            <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
            <span>Midnight Confessions</span>
          </Link>
          <Link
            href="/voice-secrets"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700/30 transition-colors"
          >
            <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
            <span>Voice Secrets</span>
          </Link>
          <Link
            href="/anonymous-collabs"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700/30 transition-colors"
          >
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span>Anonymous Collabs</span>
          </Link>
          <Link
            href="/hidden-memories"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700/30 transition-colors"
          >
            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
            <span>Hidden Memories</span>
          </Link>
          <Link
            href="/sip-and-share"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700/30 transition-colors"
          >
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>Sip & Share</span>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-16 mr-80 flex flex-col items-center justify-center min-h-screen px-8">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
            Tea Drop
          </h1>
          <p className="text-xl text-gray-300 flex items-center justify-center gap-2">
            Made with <Heart className="w-5 h-5 text-red-400 fill-current" /> for raw stories, real people and shared
            secrets
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-8 mb-16">
          <Link href="/drop">
            <Button className="w-24 h-24 rounded-full bg-transparent border-2 border-cyan-400 hover:bg-cyan-400/20 transition-all duration-300 flex flex-col items-center justify-center space-y-1">
              <Droplet className="w-6 h-6 text-cyan-400" />
              <span className="text-sm text-cyan-400">Drop</span>
            </Button>
          </Link>

          <Link href="/confess">
            <Button className="w-24 h-24 rounded-full bg-transparent border-2 border-pink-400 hover:bg-pink-400/20 transition-all duration-300 flex flex-col items-center justify-center space-y-1">
              <Sparkles className="w-6 h-6 text-pink-400" />
              <span className="text-sm text-pink-400">Confess</span>
            </Button>
          </Link>

          <Link href="/whisper">
            <Button className="w-24 h-24 rounded-full bg-transparent border-2 border-orange-400 hover:bg-orange-400/20 transition-all duration-300 flex flex-col items-center justify-center space-y-1">
              <Lock className="w-6 h-6 text-orange-400" />
              <span className="text-sm text-orange-400">Whisper</span>
            </Button>
          </Link>

          <Link href="/capture">
            <Button className="w-24 h-24 rounded-full bg-transparent border-2 border-blue-400 hover:bg-blue-400/20 transition-all duration-300 flex flex-col items-center justify-center space-y-1">
              <Video className="w-6 h-6 text-blue-400" />
              <span className="text-sm text-blue-400">Capture</span>
            </Button>
          </Link>

          <Link href="/gift">
            <Button className="w-24 h-24 rounded-full bg-transparent border-2 border-green-400 hover:bg-green-400/20 transition-all duration-300 flex flex-col items-center justify-center space-y-1">
              <Package className="w-6 h-6 text-green-400" />
              <span className="text-sm text-green-400">Gift</span>
            </Button>
          </Link>
        </div>

        {/* Input Field */}
        <div className="w-full max-w-2xl">
          <Input
            placeholder="What's on your mind?"
            className="bg-black/40 border-gray-600 text-white placeholder:text-gray-400 h-12 text-lg"
          />
        </div>
      </div>
    </div>
  )
}
