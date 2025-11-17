export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  const productos = [
    {
      "id": 1,
      "nombre": "Panty Cachetero Encaje Blanco",
      "precio": 35900,
      "imagen": "https://res.cloudinary.com/ddvrkghrj/image/upload/v1763407732/72264_000_1200X1500_v1_2_480x_uyyfwx.jpg"
    },
    {
      "id": 2,
      "nombre": "Panty Clásico Control Negro",
      "precio": 38900,
      "imagen": "https://res.cloudinary.com/ddvrkghrj/image/upload/v1763407675/012996_700_1200X1500_def_2_480x_zckrqm.jpg"
    },
    {
      "id": 3,
      "nombre": "Panty Hipster Suave Nude",
      "precio": 32900,
      "imagen": "https://res.cloudinary.com/ddvrkghrj/image/upload/v1763407657/092078_700_1200X1500_2_480x_p3c9fb.jpg"
    },
    {
      "id": 4,
      "nombre": "Panty Clásico Tul Nude",
      "precio": 31900,
      "imagen": "https://res.cloudinary.com/ddvrkghrj/image/upload/v1763407587/012969_253_1200x1500_2021_2_480x_f5m8bz.jpg"
    },
    {
      "id": 5,
      "nombre": "Panty Bikini Encaje Rosa",
      "precio": 34900,
      "imagen": "https://res.cloudinary.com/ddvrkghrj/image/upload/v1763407566/092054_700_1200X1500_2_480x_kqgrqb.jpg"
    },
    {
      "id": 6,
      "nombre": "Panty Maternal Suave Nude",
      "precio": 39900,
      "imagen": "https://res.cloudinary.com/ddvrkghrj/image/upload/v1763407541/092074_253_1200X1500_2_480x_qqwqee.jpg"
    },
    {
      "id": 7,
      "nombre": "Panty Invisible Termosellado",
      "precio": 36900,
      "imagen": "https://res.cloudinary.com/ddvrkghrj/image/upload/v1763407520/092085_253_1200X1500_2_480x_o2xn0z.jpg"
    },
    {
      "id": 8,
      "nombre": "Panty Hipster Algodón",
      "precio": 29900,
      "imagen": "https://res.cloudinary.com/ddvrkghrj/image/upload/v1763407494/012688_802_1200x1500_2021_2_480x_tvxjsp.jpg"
    },
    {
      "id": 9,
      "nombre": "Panty Bikini Protección",
      "precio": 41900,
      "imagen": "https://res.cloudinary.com/ddvrkghrj/image/upload/v1763407465/012968_700_1200x1500_2021_2_480x_nhdecy.jpg"
    },
    {
      "id": 10,
      "nombre": "Panty Confort Encaje",
      "precio": 34900,
      "imagen": "https://res.cloudinary.com/ddvrkghrj/image/upload/v1763407444/012984_700_1200X1500_2025_1_480x_pcdo5h.jpg"
    },
    {
      "id": 11,
      "nombre": "Panty Cachetero Negro",
      "precio": 34900,
      "imagen": "https://res.cloudinary.com/ddvrkghrj/image/upload/v1763407425/0233_000_1200X1500_2025_1_480x_lxrbsz.jpg"
    },
    {
      "id": 12,
      "nombre": "Panty Clásico Paquete x3",
      "precio": 49900,
      "imagen": "https://res.cloudinary.com/ddvrkghrj/image/upload/v1763407399/12669X3_S40_1200X1500_2_480x_vmychg.jpg"
    },
    {
      "id": 13,
      "nombre": "Panty Efecto Invisible",
      "precio": 38900,
      "imagen": "https://res.cloudinary.com/ddvrkghrj/image/upload/v1763407377/012960_802_1200X1500_ok_2_480x_swamlw.jpg"
    },
    {
      "id": 14,
      "nombre": "Panty Seamless Nude",
      "precio": 36900,
      "imagen": "https://res.cloudinary.com/ddvrkghrj/image/upload/v1763407356/012903_802_1200x1500_2023_2_480x_jngoo1.jpg"
    },
    {
      "id": 15,
      "nombre": "Panty Clásico Tiro Alto",
      "precio": 35900,
      "imagen": "https://res.cloudinary.com/ddvrkghrj/image/upload/v1763407174/012841_700_1200X1500_ts_def_2_480x_k30sa8.jpg"
    }
  ];

  res.status(200).json(productos);
}
