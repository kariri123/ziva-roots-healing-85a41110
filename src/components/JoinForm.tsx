import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface JoinFormProps {
    trigger?: React.ReactNode;
}

const JoinForm = ({ trigger }: JoinFormProps) => {
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });
    const { toast } = useToast();

    const handleChange = (field: keyof typeof formData, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.email) {
            toast({
                title: "Required fields missing",
                description: "Please fill in your name and email.",
                variant: "destructive",
            });
            return;
        }

        const subject = encodeURIComponent(
            `Community Membership Request - ${formData.name}`
        );
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${
                formData.phone || "Not provided"
            }\n\nMessage:\n${
                formData.message || "I would like to join the Ziva Kwawakabva community."
            }`
        );

        const to = encodeURIComponent("joinus@zivakwawakabva.co.zw");
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;

        // Open Gmail compose in a new tab (more reliable than mailto in embedded previews)
        const opened = window.open(gmailUrl, "_blank", "noopener,noreferrer");

        if (!opened) {
            window.location.href = gmailUrl;
        }

        toast({
            title: "Gmail compose opened",
            description: "Please click send in Gmail to complete your request.",
        });

        setFormData({ name: "", email: "", phone: "", message: "" });
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{trigger || (
                <Button variant="earth" size="lg" className="text-lg">
                    Join Our Community
                </Button>
            )}</DialogTrigger>

            <DialogContent className="sm:max-w-md bg-card border-border">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-foreground">
                        Join Our Community
                    </DialogTitle>
                    <DialogDescription className="text-muted-foreground">
                        Fill in your details and we'll be in touch to welcome you.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name" className="text-foreground">
                            Full Name *
                        </Label>
                        <Input
                            id="name"
                            placeholder="Your full name"
                            value={formData.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                            className="bg-background border-input"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-foreground">
                            Email Address *
                        </Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="your.email@example.com"
                            value={formData.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            className="bg-background border-input"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="phone" className="text-foreground">
                            Phone Number
                        </Label>
                        <Input
                            id="phone"
                            type="tel"
                            placeholder="+263..."
                            value={formData.phone}
                            onChange={(e) => handleChange("phone", e.target.value)}
                            className="bg-background border-input"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="message" className="text-foreground">
                            Message (Optional)
                        </Label>
                        <Textarea
                            id="message"
                            placeholder="Tell us why you'd like to join..."
                            value={formData.message}
                            onChange={(e) => handleChange("message", e.target.value)}
                            className="bg-background border-input min-h-[100px]"
                        />
                    </div>

                    <Button
                        type="submit"
                        variant="earth"
                        className="w-full py-6 text-lg sm:text-xl"
                    >
                        Send Request
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default JoinForm;
