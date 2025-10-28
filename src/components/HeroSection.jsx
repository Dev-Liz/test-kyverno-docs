import { Zap } from "lucide-react";
import { heroTags } from "../constants";


export const HeroSection = () => {

    return (
        <div className="w-full sm:h-svh bg-gradient-to-br from-dark-50 to-dark-100 
        relative py-10 sm:p-20">

            <img src="assets/images/lg-hero-ball.svg" alt="lg-hero-ball" className="
            hidden sm:inline-block absolute sm:top-20 sm:left-20"/>
            <img src="assets/images/sm-hero-ball.svg" alt="sm-hero-ball" className="hidden
            sm:inline-block absolute top-50 right-90"/>

            <div className="container py-10 sm:py-0 sm:px-10 flex flex-col justify-center 
            items-center text-center space-y-8">
                <div className="w-60 h-8 sm:h-10 sm:w-70 flex justify-center items-center space-x-2 
                rounded-4xl bg-primary-100 text-[12px] sm:text-sm sm:p-4">
                  <Zap className="w-5 h-5"/>
                  <span>Introducing CEL-Based Policies</span>
                </div>
                <h1 className="text-4xl sm:text-6xl font-bold tracking-wide text-primary-100 
                capitalize leading-12 sm:leading-16">
                    Unified
                  <span className="text-white block">Policy as code</span>
                  <span className="text-accent-100 block">For platform engineers</span>
                </h1>
                <p className="text-sm sm:text-lg max-w-100 sm:max-w-150 leading-6">
                  Kyverno, created by Nirmata, makes it simple to secure, 
                  automate, and manage your infrastructures and applications 
                  using Kubernetes-native YAML and CEL. Easy-to-learn and 
                  powered by the CNCF community.
                </p>
                <div className="flex flex-col sm:flex-row space-y-3 sm:justify-between 
                sm:items-center space-x-3">
                {heroTags.map((tag) => (
                    <div key={tag.title} className="h-10 flex justify-center 
                    items-center space-x-2 rounded-full p-4 border 
                    border-stroke text-white/70">
                        <tag.icon className="w-4 h-4"/>
                        <p className="text-sm">{tag.title}</p>
                    </div>
                ))}
             </div>
            </div>
        </div>
    )
}