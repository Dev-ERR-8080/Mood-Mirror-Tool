import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Globe, BookOpen, Users, Heart } from "lucide-react";

const Resources = () => {
    
    // 🇮🇳 Crisis Resources: Indian Helplines
    const crisisResources = [
        {
            name: "KIRAN Helpline (Govt. of India)",
            description: "24/7 National Toll-Free Helpline for Mental Health Rehabilitation",
            contact: "Call 1800-599-0019",
            icon: Phone,
        },
        {
            name: "Vandrevala Foundation Helpline",
            description: "24/7 confidential emotional support and counseling",
            contact: "Call 99996 66555",
            icon: Phone,
        },
        {
            name: "AASRA Suicide Prevention",
            description: "A professional and confidential support line",
            contact: "Call 022-27546669",
            icon: MessageCircle,
        },
    ];

    // 🇮🇳 Online Resources & Information: Indian Organizations
    const onlineResources = [
        {
            name: "NIMHANS - Digital Academy",
            description: "National Institute of Mental Health and Neurosciences resources",
            link: "https://www.nimhans.ac.in/", // Link to the primary institution
            icon: Globe,
        },
        {
            name: "MIND India",
            description: "Mental health information and advocacy in India",
            link: "https://www.mindindia.org/",
            icon: Heart,
        },
        {
            name: "Counselling and Therapy India",
            description: "Find verified therapists and counselors across major Indian cities",
            link: "https://www.counsellinginindia.com/",
            icon: BookOpen,
        },
        {
            name: "Fortis Stress Helpline",
            description: "A private hospital chain's support line for stress management",
            link: "https://www.fortishealthcare.com/", // Link to Fortis for general reference
            icon: Phone,
        },
    ];

    // 🇮🇳 Support Groups & Communities: Indian Focus
    const supportGroups = [
        {
            name: "Peer Support Groups India",
            description: "Local groups and communities focusing on various conditions (often found via local NGOs)",
        },
        {
            name: "Alcoholics Anonymous India",
            description: "Local meetings and support for alcohol addiction recovery in India",
        },
        {
            name: "Online Support Communities",
            description: "Platforms like Reddit India and dedicated forums offer community support (requires caution)",
        },
        {
            name: "LGBTQIA+ Support (e.g., Naz Foundation)",
            description: "Organizations providing support services for the LGBTQIA+ community in India",
        },
    ];

    return (
        <div className="min-h-screen bg-background">
            <Navigation />
            
            <div className="pt-32 pb-20 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold mb-4">Mental Health Resources (India 🇮🇳)</h1>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Access professional support, crisis helplines, and community resources
                        </p>
                    </div>

                    {/* Crisis Resources */}
                    <section className="mb-12">
                        <h2 className="text-2xl font-bold mb-6">Crisis & Emergency Support</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {crisisResources.map((resource, index) => {
                                const Icon = resource.icon;
                                return (
                                    <Card key={index} className="border-destructive/50">
                                        <CardHeader>
                                            <Icon className="w-8 h-8 text-destructive mb-2" />
                                            <CardTitle className="text-lg">{resource.name}</CardTitle>
                                            <CardDescription>{resource.description}</CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <Button variant="destructive" className="w-full">
                                                {/* Linking the phone number for mobile users */}
                                                <a href={`tel:${resource.contact.replace(/\D/g, '')}`}>{resource.contact}</a> 
                                            </Button>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    </section>

                    {/* Online Resources */}
                    <section className="mb-12">
                        <h2 className="text-2xl font-bold mb-6">Online Resources & Information</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {onlineResources.map((resource, index) => {
                                const Icon = resource.icon;
                                return (
                                    <Card key={index}>
                                        <CardHeader>
                                            <Icon className="w-8 h-8 text-primary mb-2" />
                                            <CardTitle className="text-lg">{resource.name}</CardTitle>
                                            <CardDescription>{resource.description}</CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <Button variant="outline" className="w-full" asChild>
                                                <a href={resource.link} target="_blank" rel="noopener noreferrer">
                                                    Visit Website
                                                </a>
                                            </Button>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    </section>

                    {/* Support Groups */}
                    <section className="mb-12">
                        <h2 className="text-2xl font-bold mb-6">Support Groups & Communities</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {supportGroups.map((group, index) => (
                                <Card key={index}>
                                    <CardHeader>
                                        <Users className="w-8 h-8 text-secondary mb-2" />
                                        <CardTitle className="text-lg">{group.name}</CardTitle>
                                        <CardDescription>{group.description}</CardDescription>
                                    </CardHeader>
                                </Card>
                            ))}
                        </div>
                    </section>

                    {/* Professional Help (Guidance remains general) */}
                    <section>
                        <Card className="bg-muted/50">
                            <CardHeader>
                                <CardTitle className="text-2xl">Finding Professional Help</CardTitle>
                                <CardDescription className="text-base">
                                    If you're looking for ongoing support, consider these options:
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-2">
                                        <div className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm shrink-0 mt-0.5">
                                            1
                                        </div>
                                        <span><strong>Primary Care Physician:</strong> Your doctor can provide referrals to mental health specialists</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <div className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm shrink-0 mt-0.5">
                                            2
                                        </div>
                                        <span><strong>Therapist or Counselor:</strong> Licensed professionals for talk therapy and counseling</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <div className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm shrink-0 mt-0.5">
                                            3
                                        </div>
                                        <span><strong>Psychiatrist:</strong> Medical doctors who can prescribe medication if needed</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <div className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm shrink-0 mt-0.5">
                                            4
                                        </div>
                                        <span><strong>Community Mental Health Centers:</strong> Often provide services on a sliding fee scale</span>
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Resources;