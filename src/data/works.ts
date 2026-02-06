export interface Work {
    id: string;
    title: string;
    director: string;
    synopsis: string;
    coverImage: string;
    gallery: string[];
    videoUrl?: string; // Optional YouTube ID
}

export const works: Work[] = [
    {
        id: "mujer-contra-viento",
        title: "Una Mujer Contra El Viento",
        director: "Merche García Jarava",
        synopsis: "Una visión contemporánea de la vida de Doña María de Molina. Un canto a la mujer en el rol de dirigente, donde aún nos siguen silenciando. Teatro clásico medieval con lenguaje y frescura contemporánea.",
        coverImage: "/images/mujer-viento.jpg",
        gallery: ["/images/mujer-viento.jpg"],
        videoUrl: "EjkWVrSRw-8"
    },
    {
        id: "el-opresor",
        title: "El Opresor",
        director: "Tris Tras Farándula",
        synopsis: "Una tragicomedia de romanos. Una exploración de las dinámicas de poder, libertad y destino ambientada en la antigua Roma con un toque de humor contemporáneo.",
        coverImage: "/images/el-opresor.jpg",
        gallery: ["/images/el-opresor.jpg"],
        videoUrl: "" // No video found
    },
    {
        id: "pabellon-dignidad",
        title: "El Pabellón de la Dignidad",
        director: "Tris Tras Farándula",
        synopsis: "Ruta Teatral sobre la memoria histórica. Un recorrido por las emociones y la historia olvidada que busca devolver la dignidad a quienes la perdieron.",
        coverImage: "/images/ruta-teatral.jpg",
        gallery: ["/images/ruta-teatral.jpg"],
        videoUrl: "" // No video found
    },
    {
        id: "que-es-poesia",
        title: "¿Qué es Poesía?",
        director: "Tris Tras Farándula",
        synopsis: "Espectáculo multidisciplinar de educación en valores. Desmitifica y desmonta los roles de género en los cuentos tradicionales. Animación a la lectura y homenaje a los clásicos.",
        coverImage: "/images/hero.jpg", // Using Hero image as placeholder due to missing assets
        gallery: ["/images/hero.jpg"],
        videoUrl: "VPSWxB5pZYU"
    }
];
