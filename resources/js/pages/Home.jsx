import { Button } from '@/components/ui/button';

export default function Home() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4">
            <h1 className="text-4xl font-bold">Laravel + Inertia + React</h1>
            <p className="text-muted-foreground">shadcn/ui is ready to use.</p>
            <div className="flex gap-2">
                <Button>Default</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="destructive">Destructive</Button>
            </div>
        </div>
    );
}
