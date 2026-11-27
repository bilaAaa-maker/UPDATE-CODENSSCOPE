import fs from "node:fs";

const CURRENT_JSON = JSON.parse(fs.readFileSync("./src/data/provinces.json", "utf8"));
const { width, height, scale, translate } = CURRENT_JSON;
const [TX, TY] = translate;

// Rumus proyeksi Mercator persis seperti di IndonesiaMap.tsx
function project([lon, lat]) {
  const l = (lon * Math.PI) / 180;
  const p = (lat * Math.PI) / 180;
  return [
    +(TX + scale * l).toFixed(1),
    +(TY - scale * Math.log(Math.tan(Math.PI / 4 + p / 2))).toFixed(1),
  ];
}

const NAME_MAP = {
  "DI. ACEH": "Aceh",
  "NANGGROE ACEH DARUSSALAM": "Aceh",
  "SUMATERA UTARA": "Sumatera Utara",
  "SUMATERA BARAT": "Sumatera Barat",
  "RIAU": "Riau",
  "KEPULAUAN RIAU": "Kepulauan Riau",
  "JAMBI": "Jambi",
  "SUMATERA SELATAN": "Sumatera Selatan",
  "KEPULAUAN BANGKA BELITUNG": "Kepulauan Bangka Belitung",
  "BANGKA BELITUNG": "Kepulauan Bangka Belitung",
  "BENGKULU": "Bengkulu",
  "LAMPUNG": "Lampung",
  "DKI JAKARTA": "DKI Jakarta",
  "JAKARTA RAYA": "DKI Jakarta",
  "JAWA BARAT": "Jawa Barat",
  "BANTEN": "Banten",
  "JAWA TENGAH": "Jawa Tengah",
  "DI YOGYAKARTA": "DI Yogyakarta",
  "DAERAH ISTIMEWA YOGYAKARTA": "DI Yogyakarta",
  "JAWA TIMUR": "Jawa Timur",
  "BALI": "Bali",
  "NUSA TENGGARA BARAT": "Nusa Tenggara Barat",
  "NUSA TENGGARA TIMUR": "Nusa Tenggara Timur",
  "KALIMANTAN BARAT": "Kalimantan Barat",
  "KALIMANTAN TENGAH": "Kalimantan Tengah",
  "KALIMANTAN SELATAN": "Kalimantan Selatan",
  "KALIMANTAN TIMUR": "Kalimantan Timur",
  "KALIMANTAN UTARA": "Kalimantan Utara",
  "SULAWESI UTARA": "Sulawesi Utara",
  "GORONTALO": "Gorontalo",
  "SULAWESI TENGAH": "Sulawesi Tengah",
  "SULAWESI BARAT": "Sulawesi Barat",
  "SULAWESI SELATAN": "Sulawesi Selatan",
  "SULAWESI TENGGARA": "Sulawesi Tenggara",
  "MALUKU": "Maluku",
  "MALUKU UTARA": "Maluku Utara",
  "PAPUA": "Papua",
  "PAPUA BARAT": "Papua Barat",
  "PAPUA BARAT DAYA": "Papua Barat Daya",
  "PAPUA TENGAH": "Papua Tengah",
  "PAPUA PEGUNUNGAN": "Papua Pegunungan",
  "PAPUA SELATAN": "Papua Selatan",
};

function cleanName(raw) {
  const key = String(raw || "").trim().toUpperCase();
  if (NAME_MAP[key]) return NAME_MAP[key];
  return key
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bDki\b/g, "DKI")
    .replace(/\bDi\b/g, "DI");
}

function geometryToPathAndCenter(geom) {
  const polygons = geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates;
  let d = "";
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

  for (const poly of polygons) {
    for (const ring of poly) {
      const step = ring.length > 600 ? 3 : ring.length > 200 ? 2 : 1;
      const pts = [];
      for (let i = 0; i < ring.length; i += step) {
        const [x, y] = project(ring[i]);
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        pts.push(`${x},${y}`);
      }
      if (pts.length > 2) d += `M${pts.join("L")}Z`;
    }
  }
  return {
    d,
    c: [+((minX + maxX) / 2).toFixed(1), +((minY + maxY) / 2).toFixed(1)],
  };
}

const SOURCES = [
  "https://raw.githubusercontent.com/ardian28/GeoJson-Indonesia-38-Provinsi/main/Provinsi/38%20Provinsi%20Indonesia%20-%20Provinsi.json",
  "https://raw.githubusercontent.com/Vizzuality/growasia_calculator/master/public/indonesia_38_provinces.geojson",
];

async function run() {
  let geo = null;
  for (const url of SOURCES) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        geo = await res.json();
        break;
      }
    } catch {}
  }

  if (!geo?.features) {
    console.error("Gagal mengunduh GeoJSON 38 provinsi. Cek koneksi internet.");
    process.exit(1);
  }

  const provinces = geo.features.map((f) => {
    const p = f.properties || {};
    const rawName = p.PROVINSI || p.Provinsi || p.NAME_1 || p.name || p.state || p.WADMPR;
    const { d, c } = geometryToPathAndCenter(f.geometry);
    return { name: cleanName(rawName), d, c };
  });

  const out = { width, height, scale, translate, provinces };
  fs.writeFileSync("./src/data/provinces.json", JSON.stringify(out));
  console.log(`Berhasil! Total provinsi tersimpan: ${provinces.length}`);
  console.log(provinces.map((p) => p.name).sort((a, b) => a.localeCompare(b, "id")).join(", "));
}

run();