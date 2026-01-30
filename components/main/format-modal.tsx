"use client"

import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Card } from "@/components/ui/card"
import { DialogTitle } from "@radix-ui/react-dialog"

export default function FormatModal({
    open,
    onSelect,
}: {
    open: boolean
    onSelect: (v: "9:16" | "16:9") => void
}) {
    return (
        <Dialog open={open}>
            <DialogContent className="bg-black/80 border-white/10">
                <DialogTitle className="text-xl font-semibold text-center mb-6">
                    Choose format
                </DialogTitle>

                <div className="grid grid-cols-2 gap-4">
                    <Card
                        onClick={() => onSelect("9:16")}
                        className="cursor-pointer hover:bg-white/10 p-6 text-center"
                    >
                        📱
                        <p className="mt-2">9 : 16</p>
                        <span className="text-sm text-muted-foreground">
                            Reels / Shorts
                        </span>
                    </Card>

                    <Card
                        onClick={() => onSelect("16:9")}
                        className="cursor-pointer hover:bg-white/10 p-6 text-center"
                    >
                        🖥
                        <p className="mt-2">16 : 9</p>
                        <span className="text-sm text-muted-foreground">
                            YouTube
                        </span>
                    </Card>
                </div>
            </DialogContent>
        </Dialog>
    )
}
