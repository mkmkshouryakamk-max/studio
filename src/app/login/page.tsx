"use client"

import { useState } from "react"
import { useAuth } from "@/firebase"
import { initiateEmailSignIn, initiateEmailSignUp, initiateAnonymousSignIn } from "@/firebase/non-blocking-login"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SignalHigh, ShieldCheck, Mail, Lock, Sparkles, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useUser } from "@/firebase"
import { useEffect } from "react"
import { useToast } from "@/hooks/use-toast"

export default function LoginPage() {
  const auth = useAuth()
  const { user, isUserLoading } = useUser()
  const { toast } = useToast()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      router.push("/")
    }
  }, [user, router])

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    const authPromise = isSignUp 
      ? initiateEmailSignUp(auth, email, password) 
      : initiateEmailSignIn(auth, email, password)
    
    authPromise.catch((error: any) => {
      setLoading(false)
      toast({
        variant: "destructive",
        title: "Authentication Failed",
        description: error.message || "Please check your credentials and try again.",
      })
    })
  }

  const handleGuest = () => {
    setLoading(true)
    initiateAnonymousSignIn(auth).catch((error: any) => {
      setLoading(false)
      toast({
        variant: "destructive",
        title: "Guest Access Failed",
        description: error.message,
      })
    })
  }

  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 animate-spin text-app-blue" />
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center min-h-[80vh] px-4">
      <Card className="w-full max-w-md bg-card/50 border-border/40 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden">
        <div className="premium-gradient h-2 w-full"></div>
        <CardHeader className="text-center space-y-4 pt-8">
          <div className="flex justify-center">
            <div className="bg-app-blue p-3 rounded-2xl shadow-lg shadow-app-blue/20">
              <SignalHigh className="w-8 h-8 text-white" />
            </div>
          </div>
          <div className="space-y-1">
            <CardTitle className="text-3xl font-black italic tracking-tighter">SIGNAL STACKS</CardTitle>
            <CardDescription className="text-muted-foreground font-medium">Institutional Grade Market Intelligence</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAuth} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Work Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="name@company.com" 
                  className="pl-10 bg-muted/20 border-border/20 h-12 rounded-xl"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Security Token (Password)</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  id="password" 
                  type="password" 
                  className="pl-10 bg-muted/20 border-border/20 h-12 rounded-xl"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <Button type="submit" disabled={loading} className="w-full h-12 bg-app-blue hover:bg-app-blue/90 text-white font-bold rounded-xl shadow-xl shadow-app-blue/20 transition-all flex items-center justify-center gap-2">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ShieldCheck className="w-5 h-5" />}
              {isSignUp ? "Create Institutional Account" : "Secure Login"}
            </Button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border/40"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-4 text-muted-foreground font-bold tracking-widest">Or Continue As</span>
            </div>
          </div>

          <Button 
            variant="outline" 
            onClick={handleGuest}
            disabled={loading}
            className="w-full h-12 border-border/40 hover:bg-muted/30 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-app-golden" />
            Guest Analyst Access
          </Button>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 pb-8">
          <button 
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-sm text-muted-foreground hover:text-app-blue transition-colors font-medium"
          >
            {isSignUp ? "Already have an account? Login" : "Don't have an account? Request Access"}
          </button>
        </CardFooter>
      </Card>
    </div>
  )
}
