"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const Heading = () => {
    return (
        <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold">
                Vos idées, vos documents et vos plans, réunis. <br />
                Bienvenue sur <span className="underline"> StructNote. </span>
            </h1>
            <h3 className="text-base sm:xl md:text-2xl font-medium">
                Application web permettant de structurer des connaissances <br /> sous forme de notes connectées et de données organisées
            </h3>

            <Button asChild>
                <Link href="/documents">
                    Entrer StructNote
                    <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
            </Button>
        </div>
    )
}