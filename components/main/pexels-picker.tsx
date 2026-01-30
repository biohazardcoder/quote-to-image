"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { DialogTitle } from "@radix-ui/react-dialog"
import { Loader2, RectangleHorizontal, RectangleVertical, Square } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"

type PexelsPhoto = {
    id: number
    src: {
        medium: string
        large2x: string
    }
}

type Props = {
    open: boolean
    onSelect: (url: string) => void
    onClose: () => void
}

export default function PexelsPicker({ open, onSelect, onClose }: Props) {
    const [query, setQuery] = useState("")
    const [images, setImages] = useState<PexelsPhoto[]>([])
    const [loading, setLoading] = useState(false)
    const [page, setPage] = useState(1)
    const [totalResults, setTotalResults] = useState(0)
    const [color, setColor] = useState("")
    const [orientation, setOrientation] = useState<"landscape" | "portrait" | "square">("landscape")
    const perPage = 4

    const searchImages = async (newPage = 1) => {
        if (!query.trim()) return
        setLoading(true)
        setPage(newPage)

        try {
            const params = new URLSearchParams({
                query,
                per_page: perPage.toString(),
                page: newPage.toString(),
                ...(color && { color }),
                ...(orientation && { orientation }),
            })

            const res = await fetch(
                `https://api.pexels.com/v1/search?${params}`,
                {
                    headers: {
                        Authorization: "8LbiOMidxRPyGe7lcR9n1rcxuTlstVlC9UVgDDHWmG7KRMw11FsHbtxY",
                    },
                }
            )

            if (!res.ok) throw new Error("Failed to fetch images")
            const data = await res.json()
            setImages(data.photos || [])
            setTotalResults(data.total_results || 0)
        } catch (error) {
            console.error(error)
            setImages([])
        } finally {
            setLoading(false)
        }
    }

    const handlePrev = () => {
        if (page > 1) searchImages(page - 1)
    }

    const handleNext = () => {
        if (page < Math.ceil(totalResults / perPage)) searchImages(page + 1)
    }

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
                <DialogTitle className="text-xl font-bold">
                    Search Images from Pexels
                </DialogTitle>
                <DialogDescription className="text-xs">
                    Keep in mind, this filter may not work perfectly in all cases.
                </DialogDescription>

                <div className="space-y-4 border-b pb-4">
                    <h1 className="text-sm font-medium mb-1">Tag</h1>
                    <Input
                        placeholder="space, galaxy, dark, stars..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && searchImages(1)}
                        className="flex-1"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="flex flex-col">
                            <h1 className="text-sm font-medium mb-1">Orientation</h1>
                            <Select
                                value={orientation}
                                onValueChange={(value) => setOrientation(value as any)}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="landscape">
                                        <div className="flex items-center gap-2">
                                            <RectangleHorizontal size={16} />
                                            <span>Landscape</span>
                                        </div>
                                    </SelectItem>
                                    <SelectItem value="portrait">
                                        <div className="flex items-center gap-2">
                                            <RectangleVertical size={16} />
                                            <span>Portrait</span>
                                        </div>
                                    </SelectItem>
                                    <SelectItem value="square">
                                        <div className="flex items-center gap-2">
                                            <Square size={16} />
                                            <span>Square</span>
                                        </div>
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <h1 className="text-sm font-medium mb-1">Color</h1>
                            <Select
                                value={color || "any"}
                                onValueChange={(value) => setColor(value === "any" ? "" : value)}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Any Color" />
                                </SelectTrigger>
                                <SelectContent>
                                    {["any", "red", "orange", "yellow", "green", "turquoise", "blue", "violet", "pink", "brown", "black", "gray", "white"].map((col) => (
                                        <SelectItem key={col} value={col}>
                                            <span className={`inline-block w-3 h-3 border border-border rounded-full mr-2`} style={{ backgroundColor: col === "any" ? "gray" : col }}></span> {col.charAt(0).toUpperCase() + col.slice(1)}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        {!query && (<p className="text-xs opacity-60 font-mono  text-destructive text-center">Enter a search query to continue</p>)}
                        <Button variant="default" disabled={!query} onClick={() => searchImages(1)}>
                            Apply Filters
                        </Button>
                    </div>
                </div>

                {loading && (
                    <div className="flex flex-col items-center justify-center py-8 gap-2">
                        <Loader2 size={32} className="animate-spin text-primary" />
                        <p className="text-sm text-muted-foreground">Loading images...</p>
                    </div>
                )}

                {!loading && images.length > 0 && (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                            {images.map((img) => (
                                <div
                                    key={img.id}
                                    className=" overflow-hidden rounded-lg cursor-pointer group"
                                    onClick={() => {
                                        onSelect(img.src.large2x)
                                        onClose()
                                    }}
                                >
                                    <img
                                        src={img.src.medium}
                                        alt=""
                                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t">
                            <Button
                                variant="outline"
                                onClick={handlePrev}
                                disabled={page === 1}
                            >
                                ← Previous
                            </Button>
                            <span className="text-sm text-muted-foreground">
                                Page {page} of {Math.max(1, Math.ceil(totalResults / perPage))}
                            </span>
                            <Button
                                variant="outline"
                                onClick={handleNext}
                                disabled={page >= Math.ceil(totalResults / perPage)}
                            >
                                Next →
                            </Button>
                        </div>
                    </div>
                )}

                {!loading && images.length === 0 && query && (
                    <div className="text-center py-12 text-muted-foreground">
                        <p>No images found. Try a different search.</p>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    )
}
