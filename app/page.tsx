"use client"

import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import * as htmlToImage from "html-to-image"
import PexelsPicker from "@/components/main/pexels-picker"
import { Navbar } from "@/components/main/navbar"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileSearch2, FileUp, RectangleHorizontal, RectangleVertical, Square, SquareArrowDown, SquareArrowLeft, SquareArrowRight, SquareArrowUp, SquareSquare } from "lucide-react"

export default function Home() {
  const previewRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [imagePosition, setImagePosition] = useState<"top" | "center" | "bottom" | "left" | "right">("center")
  const [authorPosition, setAuthorPosition] = useState<"left" | "center" | "right">("center")
  const [image, setImage] = useState<string>("")
  const [text, setText] = useState("")
  const [author, setAuthor] = useState("")
  const [pexelsOpen, setPexelsOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [ratio, setRatio] = useState<"16:9" | "9:16" | "1:1">("16:9")
  const [textColor, setTextColor] = useState("#000")
  const [textBgColor, setTextBgColor] = useState("rgba(255, 255, 255, 1)")
  const [textFont, setTextFont] = useState("font-serif")
  const [textSize, setTextSize] = useState(20)
  const [authorColor, setAuthorColor] = useState("#666666")
  const [authorFont, setAuthorFont] = useState("font-sans")
  const [authorSize, setAuthorSize] = useState(14)
  const [borderRadius, setBorderRadius] = useState(8)
  const [padding, setPadding] = useState(24)
  const [bgOpacity, setBgOpacity] = useState(100)
  const [textPositionX, setTextPositionX] = useState(50)
  const [textPositionY, setTextPositionY] = useState(50)

  const fontClasses: { [key: string]: string } = {
    "font-serif": "Georgia, serif",
    "font-sans": "Arial, sans-serif",
    "font-mono": "Courier, monospace",
    "font-playfair": "'Playfair Display', serif",
    "font-roboto": "'Roboto', sans-serif",
    "font-open-sans": "'Open Sans', sans-serif",
    "font-merriweather": "'Merriweather', serif",
    "font-cursive": "'Cursive', Cursive",
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string
        setImage(dataUrl)
      }
      reader.readAsDataURL(file)
    }
  }

  const downloadImage = async () => {
    if (!previewRef.current || !image) return
    const dataUrl = await htmlToImage.toPng(previewRef.current)
    const link = document.createElement("a")
    link.download = "quote-to-image.png"
    link.href = dataUrl
    link.click()
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 p-8">

        {step === 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold font-mono">Image</h2>

            <div className="space-y-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button
                className="font-mono w-full"
                variant="default"
                onClick={() => fileInputRef.current?.click()}
              >
                <FileUp /> Upload from device
              </Button>
              <Button
                className="font-mono w-full"
                variant="default"
                onClick={() => setPexelsOpen(true)}
              >
                <FileSearch2 /> Browse from internet
              </Button>
            </div>
            <Separator className="mt-2" />
            <div className="space-x-2">
              <h1 className="text-lg font-semibold mb-2">Aspect Ratio: <span className="font-mono font-medium">{ratio}</span></h1>
              <Button
                className="font-mono"
                size={"icon"}
                variant={ratio === "16:9" ? "default" : "outline"}
                onClick={() => setRatio("16:9")}
              >
                <RectangleHorizontal />
              </Button>
              <Button
                className="font-mono"
                size={"icon"}
                variant={ratio === "9:16" ? "default" : "outline"}
                onClick={() => setRatio("9:16")}
              >
                <RectangleVertical />
              </Button>
              <Button
                className="font-mono"
                size={"icon"}
                variant={ratio === "1:1" ? "default" : "outline"}
                onClick={() => setRatio("1:1")}
              >
                <Square />
              </Button>
            </div>
            <Separator className="mt-2" />
            <div className="space-x-2 space-y-2">
              <h1 className="text-lg font-semibold mb-2">Position:</h1>
              <Button className="font-mono" size={"icon"} variant={imagePosition === "top" ? "default" : "outline"} onClick={() => setImagePosition("top")}><SquareArrowUp /></Button>
              <Button className="font-mono" size={"icon"} variant={imagePosition === "bottom" ? "default" : "outline"} onClick={() => setImagePosition("bottom")}><SquareArrowDown /></Button>
              <Button className="font-mono" size={"icon"} variant={imagePosition === "center" ? "default" : "outline"} onClick={() => setImagePosition("center")}><SquareSquare /></Button>
              <Button className="font-mono" size={"icon"} variant={imagePosition === "left" ? "default" : "outline"} onClick={() => setImagePosition("left")}><SquareArrowLeft /></Button>
              <Button className="font-mono" size={"icon"} variant={imagePosition === "right" ? "default" : "outline"} onClick={() => setImagePosition("right")}><SquareArrowRight /></Button>
            </div>
            <Separator className="mt-2" />
            {!image && (<p className="text-xs opacity-60 font-mono  text-destructive text-center">Choose an image to continue</p>)}
            <Button onClick={() => setStep(1)} disabled={!image} className="w-full">Next</Button>
            <div className="flex gap-2 justify-center">
              {[0, 1, 2, 3].map((stepNum) => (
                <div key={stepNum} className={`w-3 h-3 rounded-full transition-all ${step === stepNum ? "bg-accent-foreground" : "bg-muted-foreground/50"}`} />
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold font-mono">Text</h2>

            <Input
              placeholder="Enter text"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />

            <Separator />
            <label className="text-sm font-semibold">
              Position
            </label>
            <div className="mt-2"> <label className="text-sm font-semibold">X : <span className="font-mono">{textPositionX}%</span></label> <Input type="range" min="0" max="100" value={textPositionX} onChange={(e) => setTextPositionX(Number(e.target.value))} className="w-full" /> </div>
            <div className="mt-2"> <label className="text-sm font-semibold">Y : <span className="font-mono">{textPositionY}%</span></label> <Input type="range" min="0" max="100" value={textPositionY} onChange={(e) => setTextPositionY(Number(e.target.value))} className="w-full" /> </div>
            <Separator />
            <div className="space-y-2">
              <label className="text-sm font-semibold">
                Size : <span className="font-mono">{textSize}px</span>
              </label>
              <Input
                type="range"
                min="14"
                max="48"
                value={textSize}
                onChange={(e) => setTextSize(Number(e.target.value))}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <label className="text-sm font-semibold">
                  Color :
                </label>
                <Input
                  type="color"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                  className="h-10 w-20"
                />
              </div>
              <span className="w-0.5 bg-muted h-8" />
              <div className="flex items-center gap-2">
                <label className="text-sm font-semibold">Font :</label>
                <Select value={textFont} onValueChange={setTextFont}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.keys(fontClasses).map((font) => (
                      <SelectItem key={font} value={font} className="font-mono" style={{ fontFamily: fontClasses[font] }}>
                        {font.replace("font-", "").charAt(0).toUpperCase() + font.replace("font-", "").slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />
            {!text && (<p className="text-xs opacity-60 font-mono text-destructive text-center">Write text to continue</p>)}
            <Button variant="outline" onClick={() => setStep(0)} className="w-full">
              Previous
            </Button>

            <Button onClick={() => setStep(2)} disabled={!text} className="w-full">
              Next
            </Button>
            <div className="flex gap-2 justify-center">
              {[0, 1, 2, 3].map((stepNum) => (
                <div key={stepNum} className={`w-3 h-3 rounded-full transition-all ${step === stepNum ? "bg-accent-foreground" : "bg-muted-foreground/50"}`} />
              ))}
            </div>
          </div>
        )}


        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold font-mono">Author</h2>
            <p className="text-xs text-muted-foreground font-mono ">You can continue without an author</p>
            <Input
              placeholder="Author name"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />

            <Separator />

            <div className="space-y-2">
              <label className="text-sm font-semibold">Color :</label>
              <Input
                type="color"
                value={authorColor}
                onChange={(e) => setAuthorColor(e.target.value)}
                className="h-10"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">
                Size : <span className="font-mono">{authorSize}px</span>
              </label>
              <Input
                type="range"
                min="10"
                max="32"
                value={authorSize}
                onChange={(e) => setAuthorSize(Number(e.target.value))}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Position :</label>
              <div className="flex gap-2">
                {["left", "center", "right"].map((pos) => (
                  <Button
                    key={pos}
                    variant={authorPosition === pos ? "default" : "outline"}
                    onClick={() => setAuthorPosition(pos as any)}
                    className="text-xs font-mono"
                    size={"icon"}
                  >
                    {
                      pos === "left" ? <SquareArrowLeft /> : pos === "center" ? <SquareSquare /> : <SquareArrowRight />
                    }
                  </Button>
                ))}
              </div>
            </div>

            <Separator />

            <Button variant="outline" onClick={() => setStep(1)} className="w-full">
              Previous
            </Button>
            <Button onClick={() => setStep(3)} className="w-full">
              Next
            </Button>
            <div className="flex gap-2 justify-center">
              {[0, 1, 2, 3].map((stepNum) => (
                <div key={stepNum} className={`w-3 h-3 rounded-full transition-all ${step === stepNum ? "bg-accent-foreground" : "bg-muted-foreground/50"}`} />
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold font-mono">Background</h2>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Background Color</label>
              <Input
                type="color"
                value={textBgColor}
                onChange={(e) => setTextBgColor(e.target.value)}
                className="h-10"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">
                Opacity <span className="font-mono">{bgOpacity}%</span>
              </label>
              <Input
                type="range"
                min="0"
                max="100"
                value={bgOpacity}
                onChange={(e) => setBgOpacity(Number(e.target.value))}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">
                Border Radius <span className="font-mono">{borderRadius}px</span>
              </label>
              <Input
                type="range"
                min="0"
                max="32"
                value={borderRadius}
                onChange={(e) => setBorderRadius(Number(e.target.value))}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">
                Padding <span className="font-mono">{padding}px</span>
              </label>
              <Input
                type="range"
                min="8"
                max="64"
                value={padding}
                onChange={(e) => setPadding(Number(e.target.value))}
              />
            </div>

            <Separator />

            <Button variant="outline" onClick={() => setStep(2)} className="w-full">
              Previous
            </Button>
            <Button onClick={downloadImage} className="w-full">
              Download
            </Button>
            <div className="flex gap-2 justify-center">
              {[0, 1, 2, 3].map((stepNum) => (
                <div key={stepNum} className={`w-3 h-3 rounded-full transition-all ${step === stepNum ? "bg-accent-foreground" : "bg-muted-foreground/50"}`} />
              ))}
            </div>
          </div>
        )}



        <div className="flex flex-col items-center gap-4 md:mt-0">
          {image ? (
            <div
              ref={previewRef}
              className={`relative flex items-center mt-4 justify-center overflow-hidden mx-auto w-full sm:w-90 md:w-120 ${ratio === "9:16" ? "aspect-9/16" : ratio === "1:1" ? "aspect-square" : "aspect-video"}`}
              style={{
                backgroundImage: `url(${image})`,
                backgroundSize: "cover",
                backgroundPosition: imagePosition === "top" ? "top center" : imagePosition === "center" ? "center center" : imagePosition === "left" ? "left center" : imagePosition === "right" ? "right center" : "bottom center",
              }}
            >
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-black/10" />

              <div
                className="z-10 flex flex-col text-center absolute"
                style={{
                  borderRadius: `${borderRadius}px`,
                  padding: `${padding}px`,
                  left: `${textPositionX}%`,
                  top: `${textPositionY}%`,
                  transform: "translate(-50%, -50%)",
                  backgroundColor: `rgba(${parseInt(textBgColor.slice(1, 3), 16)}, ${parseInt(textBgColor.slice(3, 5), 16)}, ${parseInt(textBgColor.slice(5, 7), 16)}, ${bgOpacity / 100})`,
                }}
              >
                <p
                  style={{
                    color: textColor,
                    fontSize: `${textSize}px`,
                    fontFamily: fontClasses[textFont],
                    lineHeight: "1.5",
                    zIndex: 20,
                    fontWeight: 600,
                  }}
                  className="w-full"
                >
                  {text || "Text goes here"}
                </p>
                {author && (
                  <span
                    className={`${authorPosition === "left" ? "text-start" : authorPosition === "right" ? "text-end" : "text-center"} w-full`}
                    style={{
                      color: authorColor,
                      fontSize: `${authorSize}px`,
                      fontFamily: fontClasses[authorFont],
                      marginTop: "1rem",
                      opacity: 0.8,
                    }}
                  >
                    {author}
                  </span>
                )}
              </div>
            </div>
          ) : (
            <p className={`text-muted-foreground mt-4 bg-secondary flex items-center justify-center font-sans border border-border w-full sm:w-90 md:w-10/12 ${ratio === "9:16" ? "aspect-9/16" : ratio === "1:1" ? "aspect-square" : "aspect-video"}`}>No image selected</p>
          )}
        </div>

        <PexelsPicker open={pexelsOpen} onClose={() => setPexelsOpen(false)} onSelect={(url) => setImage(url)} />
      </div>
    </>
  )
}
