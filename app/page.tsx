import { ThemeProvider } from "@/components/theme-provider"
import { TypingGame } from "@/components/typing-game"

export default function Home() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <TypingGame />
    </ThemeProvider>
  )
}
