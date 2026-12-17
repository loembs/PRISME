import { Link } from "react-router-dom";
import { Instagram, Youtube, Mail } from "lucide-react";

export function Footer() {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        "À Propos": [
            { label: "Notre Mission", href: "/about" },
            { label: "L'Équipe", href: "/team" },
            { label: "Carrières", href: "/careers" },
            { label: "Contact", href: "/contact" },
        ],
        "Rubriques": [
            { label: "Sous le Prisme", href: "/category/sous-le-prisme" },
            { label: "Prisme Infos", href: "/category/prisme-infos" },
            { label: "Prisme Stories", href: "/category/prisme-stories" },
            { label: "Prisme Tendances", href: "/category/prisme-tendances" },
            { label: "Prisme JOJ", href: "/category/prisme-joj" },
            { label: "Prisme Sport", href: "/category/prisme-sport" },
        ],
        "Légal": [
            { label: "Conditions d'utilisation", href: "/terms" },
            { label: "Politique de confidentialité", href: "/privacy" },
            { label: "Cookies", href: "/cookies" },
            { label: "Mentions légales", href: "/legal" },
        ],
    };

    const socialLinks = [
        { icon: Instagram, href: "https://www.instagram.com/primes_medias/", label: "Instagram" },
        { icon: Youtube, href: "https://www.youtube.com/@PrismeMedias", label: "YouTube" },
    ];

    return (
        <footer className="w-full bg-background border-t border-border mt-20">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-16">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
                    {/* Brand Section */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="inline-block mb-6">
                            <img
                                src="https://res.cloudinary.com/dlna2kuo1/image/upload/v1777988066/Prisme_logo_exports_logotype_et_tagline_jaune_sur_bg_vert_v5qty4.png"
                                alt="Prisme"
                                className="h-80 w-80 object-contain"
                            />
                        </Link>
                        <p className="text-base text-muted-foreground mb-8 max-w-sm leading-relaxed">
                            Votre source d'information et de documentaires sur l'Afrique.
                            Découvrez des histoires qui comptent, racontées par ceux qui les vivent.
                        </p>

                        {/* Newsletter */}
                        <div className="flex flex-col sm:flex-row gap-3 max-w-md">
                            <input
                                type="email"
                                placeholder="Votre email"
                                className="flex-1 bg-secondary border border-border rounded-full px-5 py-3 text-sm text-white placeholder:text-white/90 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                            />
                            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                                <Mail className="w-4 h-4" />
                                S'abonner
                            </button>
                        </div>
                    </div>

                    {/* Links Sections */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h3 className="font-bold text-sm uppercase tracking-wider mb-4">{title}</h3>
                            <ul className="space-y-2">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            to={link.href}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center md:text-left">
                        <p className="text-sm text-muted-foreground">
                            © {currentYear} Prisme Media. Tous droits réservés.
                        </p>
                        <span className="hidden sm:inline text-muted-foreground/50">•</span>
                        <p className="text-xs text-muted-foreground/80">
                            Made by Andal Technologie
                        </p>
                    </div>

                    {/* Social Links */}
                    <div className="flex items-center gap-4">
                        {socialLinks.map((social) => {
                            const Icon = social.icon;
                            return (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-muted-foreground hover:text-primary transition-colors"
                                    aria-label={social.label}
                                >
                                    <Icon className="w-5 h-5" />
                                </a>
                            );
                        })}
                    </div>
                </div>
            </div>
        </footer>
    );
}
