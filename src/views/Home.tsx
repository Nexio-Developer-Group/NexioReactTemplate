import { Button } from "@/components/ui/button"
import { APP_CONFIG } from "@/config/app.config"

const Home = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background">
            <div className="text-center space-y-6">
                <h1 className="text-5xl font-bold text-foreground">
                    Welcome to {APP_CONFIG.name}
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl">
                    {APP_CONFIG.tagline}
                </p>
                <div className="flex gap-4 justify-center pt-4">
                    <Button size="lg">Get Started</Button>
                    <Button size="lg" variant="outline">Learn More</Button>
                </div>
            </div>
        </div>
    )
}

export default Home

