import { ModeToggle } from "../theme-toggle"

export const Navbar = () => {
    return (
        <div className="h-16 bg-secondary sticky top-0 z-50 px-8 flex items-center justify-between border-b border-border">
            <h1 className="text-xl font-semibold font-sans capitalize">Quote to image</h1>
            <ModeToggle />
        </div>
    )
}
