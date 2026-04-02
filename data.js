const palettes = [
    {
        id: "p1",
        colors: ["#D1B392", "#3A3536", "#BD3B22", "#4B6D4B"],
        tags: ["Natural", "Earth", "Contrast"],
        span: "rowspan-2 colspan-2"
    },
    {
        id: "p2",
        colors: ["#D85640", "#36353D", "#EBB676"],
        tags: ["Warm", "Night", "Vibrant"],
        span: "colspan-1"
    },
    {
        id: "p3",
        colors: ["#6E3B4A", "#E7D5C5", "#B9979B", "#46374F"],
        tags: ["Muted", "Plum", "Dusty"],
        span: "rowspan-2"
    },
    {
        id: "p4",
        colors: ["#1F5979", "#D7AA4B", "#2B8163", "#6A232F"],
        tags: ["Jewel", "Deep", "Classic"],
        span: "colspan-2"
    },
    {
        id: "p5",
        colors: ["#ADBB9C", "#DA7D56", "#445D47"],
        tags: ["Moss", "Terracotta"],
        span: "colspan-1"
    },
    {
        id: "p6",
        colors: ["#367786", "#C89E60", "#C64741"],
        tags: ["Teal", "Retro", "Spice"],
        span: "colspan-1"
    },
    {
        id: "p7",
        colors: ["#AD8A64", "#2F2E30", "#B1B2AC"],
        tags: ["Neutral", "Stone"],
        span: "colspan-2"
    },
    {
        id: "p8",
        colors: ["#CA252B", "#1D5668", "#943B42"],
        tags: ["Cherry", "Ocean"],
        span: "colspan-1"
    },
    {
        id: "p9",
        colors: ["#EADBB6", "#324445", "#5F8B83", "#B14336"],
        tags: ["Vintage", "Aqua", "Rust"],
        span: "colspan-2 rowspan-2"
    },
    {
        id: "p10",
        colors: ["#4F4F54", "#D8B27F", "#782A31"],
        tags: ["Slate", "Gold"],
        span: "colspan-1"
    },
    {
        id: "p11",
        colors: ["#D9C5B2", "#333333", "#732626"],
        tags: ["Wada-Classic", "Muted", "Deep"],
        span: "rowspan-1 colspan-2"
    },
    {
        id: "p12",
        colors: ["#595959", "#BF9B7A", "#262626"],
        tags: ["Industrial", "Earth", "Contrast"],
        span: "rowspan-2 colspan-1"
    },
    {
        id: "p13",
        colors: ["#F2E6D9", "#8C7365", "#403029"],
        tags: ["Natural", "Sepia", "Vintage"],
        span: "rowspan-1 colspan-1"
    },
    {
        id: "p14",
        colors: ["#D94141", "#262626", "#F2F2F2"],
        tags: ["Graphic", "Bold", "Modern"],
        span: "rowspan-1 colspan-1"
    },
    {
        id: "p15",
        colors: ["#A68060", "#594239", "#D9D9D9"],
        tags: ["Wood", "Shadow", "Neutral"],
        span: "rowspan-2 colspan-2"
    },
    {
        id: "p16",
        colors: ["#213D59", "#44738C", "#BFD1D9"],
        tags: ["Ocean", "Cold", "Corporate"],
        span: "rowspan-1 colspan-2"
    },
    {
        id: "p17",
        colors: ["#D9B1A3", "#8C5E58", "#402621"],
        tags: ["Skin", "Warm", "Terracotta"],
        span: "rowspan-1 colspan-1"
    },
    {
        id: "p18",
        colors: ["#736D3D", "#A6A177", "#D9D7C1"],
        tags: ["Olive", "Military", "Soft"],
        span: "rowspan-1 colspan-1"
    },
    {
        id: "p19",
        colors: ["#D93636", "#731919", "#BF8F8F"],
        tags: ["Red-Scale", "Monochrome", "Strong"],
        span: "rowspan-2 colspan-1"
    },
    {
        id: "p20",
        colors: ["#263340", "#516673", "#89A6A6"],
        tags: ["Steel", "Slate", "Cold"],
        span: "rowspan-1 colspan-2"
    },
    {
        id: "p21",
        colors: ["#F2C230", "#BF9000", "#594400"],
        tags: ["Gold", "Ochre", "Rich"],
        span: "rowspan-1 colspan-1"
    },
    {
        id: "p22",
        colors: ["#403B33", "#736A5C", "#BFB199"],
        tags: ["Stone", "Taupe", "Organic"],
        span: "rowspan-1 colspan-1"
    },
    {
        id: "p23",
        colors: ["#BF3030", "#F2F2F2", "#262626"],
        tags: ["Signal", "Minimal", "Clean"],
        span: "rowspan-2 colspan-2"
    },
    {
        id: "p24",
        colors: ["#595441", "#8C866D", "#D9D5C5"],
        tags: ["Sage", "Desert", "Pale"],
        span: "rowspan-1 colspan-2"
    },
    {
        id: "p25",
        colors: ["#0D0D0D", "#404040", "#737373"],
        tags: ["Greyscale", "Shadow", "Matte"],
        span: "rowspan-1 colspan-1"
    },
    {
        id: "p26",
        colors: ["#264D26", "#4D734D", "#D9E6D9"],
        tags: ["Forest", "Evergreen", "Soft-Light"],
        span: "rowspan-2 colspan-1"
    },
    {
        id: "p27",
        colors: ["#D98282", "#A64B4B", "#591A1A"],
        tags: ["Rose", "Wine", "Deep-Red"],
        span: "rowspan-1 colspan-1"
    },
    {
        id: "p28",
        colors: ["#BF9B30", "#D9C582", "#F2F2F2"],
        tags: ["Sand", "Elegant", "Bright"],
        span: "rowspan-1 colspan-1"
    },
    {
        id: "p29",
        colors: ["#1A2633", "#334D66", "#D9E6F2"],
        tags: ["Midnight", "Sky", "Contrast"],
        span: "rowspan-2 colspan-2"
    },
    {
        id: "p30",
        colors: ["#A66060", "#D99A9A", "#401A1A"],
        tags: ["Clay", "Warm-Grey", "Dark"],
        span: "rowspan-1 colspan-2"
    },
    {
        id: "p31",
        colors: ["#262626", "#D9D9D9", "#737373"],
        tags: ["Monochrome", "Balance"],
        span: "colspan-1"
    },
    {
        id: "p32",
        colors: ["#F29F05", "#F28705", "#D95204"],
        tags: ["Orange", "Heat", "Energy"],
        span: "rowspan-1 colspan-1"
    },
    {
        id: "p33",
        colors: ["#023059", "#0367A6", "#0487D9"],
        tags: ["Blue-Depth", "Gradient"],
        span: "colspan-2"
    },
    {
        id: "p34",
        colors: ["#4D4D4D", "#A6A6A6", "#F2F2F2"],
        tags: ["Silver", "Clean"],
        span: "colspan-1"
    },
    {
        id: "p35",
        colors: ["#731702", "#BF3604", "#D94D1A"],
        tags: ["Fire", "Ember"],
        span: "rowspan-2"
    },
    {
        id: "p36",
        colors: ["#260101", "#591010", "#8C1C1C"],
        tags: ["Blood-Moon", "Dark"],
        span: "colspan-1"
    },
    {
        id: "p37",
        colors: ["#BF9411", "#D9C582", "#73590C"],
        tags: ["Brass", "Antique"],
        span: "colspan-2"
    },
    {
        id: "p38",
        colors: ["#0D0D0D", "#BFBFBF", "#595959"],
        tags: ["Concrete", "Grey"],
        span: "colspan-1"
    },
    {
        id: "p39",
        colors: ["#F2F2F2", "#D9C5B2", "#A68060"],
        tags: ["Paper", "Soft-Wood"],
        span: "rowspan-1 colspan-2"
    },
    {
        id: "p40",
        colors: ["#012626", "#024040", "#037373"],
        tags: ["Emerald", "Deep-Green"],
        span: "colspan-1"
    },
    {
        id: "p41",
        colors: ["#3E4E50", "#FACFAD"],
        tags: ["Modern", "Contrast", "Soft"],
        span: "colspan-1 rowspan-1"
    },
    {
        id: "p42",
        colors: ["#603940", "#D39EAF"],
        tags: ["Traditional", "Berry"],
        span: "colspan-1 rowspan-1"
    },
    {
        id: "p43",
        colors: ["#2C3E50", "#E67E22"],
        tags: ["Deep", "Accent", "Vivid"],
        span: "colspan-1 rowspan-1"
    },
    {
        id: "p44",
        colors: ["#7F8C8D", "#F1C40F"],
        tags: ["Industrial", "Highlight"],
        span: "colspan-1 rowspan-1"
    },
    {
        id: "p45",
        colors: ["#1B1B1B", "#C0C0C0"],
        tags: ["Monochrome", "Elegant"],
        span: "colspan-1 rowspan-1"
    },
    {
        id: "p46",
        colors: ["#445D47", "#D1B392"],
        tags: ["Forest", "Sand"],
        span: "colspan-1 rowspan-1"
    },
    {
        id: "p47",
        colors: ["#BD3B22", "#3A3536"],
        tags: ["Japan-Red", "Ink"],
        span: "colspan-1 rowspan-1"
    },
    {
        id: "p48",
        colors: ["#1F5979", "#E7D5C5"],
        tags: ["Deep-Sea", "Shell"],
        span: "colspan-1 rowspan-1"
    },
    {
        id: "p49",
        colors: ["#AD8A64", "#2F2E30"],
        tags: ["Earth", "Night"],
        span: "colspan-1 rowspan-1"
    },
    {
        id: "p50",
        colors: ["#367786", "#C64741"],
        tags: ["Teal", "Coral"],
        span: "colspan-1 rowspan-1"
    }
];