export interface Work {
    id: string;
    title: string;
    director: string;
    synopsis: string;
    author?: string; // New field for Autoría
    coverImage: string;
    gallery: string[];
    videoUrl?: string; // Optional YouTube ID
    dossierUrl?: string; // Ver Dossier (Link or PDF)
    riderUrl?: string; // Link to Rider
    reviews?: { source: string; quote: string; url?: string }[]; // Optional news/reviews
    riderContent?: string; // Text content for rider
}

export const works: Work[] = [
    {
        id: "el-opresor",
        title: "El Opresor",
        director: "Merche García Jarava",
        author: "José Mª Pérez Delgado",
        synopsis: "Una divertida comedia agridulce que nos muestra la condición humana. Shakespeare en 'Julio César' refleja las tensiones políticas; El Opresor, basada también en la antigua Roma, refleja nuestra situación actual de opresión, injusticia social y corrupción. 'La aceptación de la opresión por parte del oprimido acaba por ser complicidad' (Sartre).",
        coverImage: "/images/el-opresor-cartel.jpg",
        gallery: [],
        dossierUrl: "/pdfs/dossier-el-opresor.pdf",
        riderUrl: "/pdfs/rider-el-opresor.pdf",
        videoUrl: "wrTGfhxJXXk"
    },
    {
        id: "mujer-contra-viento",
        title: "Una Mujer Contra El Viento",
        director: "Mercedes García Jarava",
        author: "José María Pérez Delgado y textos de Tirso de Molina",
        synopsis: "Una visión contemporánea de la vida de Doña María de Molina. Una madre coraje, abuela, viuda, y reina a pesar de los contratiempos. Un canto a la mujer en el rol de dirigente. Teatro clásico medieval con lenguaje y frescura contemporánea.",
        coverImage: "/images/mujer-viento-final.png",
        gallery: ["/images/mujer-viento-final.png"],
        dossierUrl: "https://onedrive.live.com/?authkey=%21AFvS5S3N2nzUBrg&cid=3DF38F88FF35EEE6&id=3DF38F88FF35EEE6%21132&parId=3DF38F88FF35EEE6%21130&o=OneUp",
        riderUrl: "",
        videoUrl: "5Lq2_Y6TGuM"
    },
    {
        id: "seda-y-espinas",
        title: "Seda y Espinas",
        director: "Merche García Jarava",
        author: "José María Pérez Delgado",
        synopsis: "Tres culturas, un solo cielo. Una obra de teatro histórico medieval en tono de humor, una tragicomedia que es una verdadera lección de historia y tolerancia entre los pueblos. Un alegato contra todas las guerras.",
        coverImage: "/images/seda-y-espinas.png",
        gallery: ["/images/seda-y-espinas.png"],
        dossierUrl: "",
        riderUrl: "",
        videoUrl: "AI184qMFdm4",
        reviews: [
            { source: "El Correo de Andalucía", quote: "Guillena viaja a su pasado medieval y andalusí.", url: "https://elcorreoweb.es/provincia/guillena-viaja-a-su-pasado-medieval-y-andalusi-KY86078" }
        ]
    },
    {
        id: "hacer-el-amor",
        title: "¿Y para ti esto es hacer el amor?",
        director: "Merche García Jarava",
        author: "Merche García Jarava (Adaptación libre de Darío Fo y Franca Rame)",
        synopsis: "Una obra teatral cargada de mensaje sobre la dignidad de la mujer en materia afectivo-sexual en tono de comedia.",
        coverImage: "/images/hacer-el-amor-cartel.jpg",
        gallery: ["/images/hacer-el-amor-v3.png"],
        dossierUrl: "DOSSIER PROMO y para ti esto es hacer el amor.pdf",
        riderUrl: "",
        videoUrl: "g5SEjhDoLRU",
        reviews: [
            { source: "Diputación de Córdoba", quote: "Catálogo de Artistas", url: "https://cultura.dipucordoba.es/artista/compania-tris-tras-farandula/" }
        ]
    },
    {
        id: "vacio-2",
        title: "",
        director: "",
        synopsis: "",
        coverImage: "/images/red-placeholder.jpg",
        gallery: [],
        dossierUrl: "",
        riderUrl: "",
        videoUrl: ""
    },
    {
        id: "que-es-poesia",
        title: "¿Qué es Poesía?",
        director: "Merche García Jarava",
        author: "Merche García Jarava",
        synopsis: "Espectáculo multidisciplinar de educación en valores. Desmitifica y desmonta los roles de género en los cuentos tradicionales. Animación a la lectura y homenajes divertidos a los clásicos.",
        coverImage: "/images/que-es-poesia-final.png",
        gallery: ["/images/que-es-poesia-final.png"],
        videoUrl: "VPSWxB5pZYU",
        dossierUrl: "https://drive.google.com/file/d/1ak8Yz63nx3JPVcCZ4X4llNtuAMNRovth/view?usp=sharing",
        riderUrl: "",
        reviews: [
            { source: "Casariche.es", quote: "Noticia sobre la obra", url: "https://www.casariche.es/?p=41166" }
        ]
    }
];
