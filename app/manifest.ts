import type { MetadataRoute } from "next";

/**
 * Wires up the icons that were already sitting in public/assets/favicon but
 * that nothing referenced — `site.webmanifest` shipped in the repo and was
 * never linked.
 */
export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Invoify — Free Invoice Generator",
        short_name: "Invoify",
        description:
            "Build an invoice from thirteen templates and download it as a PDF.",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#2563EB",
        icons: [
            {
                src: "/assets/img/invoify-logo.png?v=2",
                sizes: "1024x1024",
                type: "image/png",
            },
            {
                src: "/assets/img/invoify-logo.png?v=2",
                sizes: "1024x1024",
                type: "image/png",
            },
            {
                src: "/assets/img/invoify-logo.png?v=2",
                sizes: "1024x1024",
                type: "image/png",
                purpose: "maskable",
            },
        ],
    };
}
