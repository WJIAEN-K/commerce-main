export type DoorItem = {
  id: string;
  slug: string;
  folder: string;
  nameZh: string;
  nameEn: string;
  images: string[];
  cover: string;
};

const base = "/doors";

const imageList: Record<string, string[]> = {
  门1: [
    "微信图片_2026-03-04_113552_921.jpg",
    "微信图片_2026-03-04_113612_457.jpg",
  ],
  门2: [
    "微信图片_2026-03-04_113813_969.jpg",
    "微信图片_2026-03-04_113818_217.jpg",
    "微信图片_2026-03-04_113821_274.jpg",
    "微信图片_2026-03-04_113823_977.jpg",
  ],
  门3: [
    "微信图片_2026-03-04_113832_985.jpg",
    "微信图片_2026-03-04_113838_049.jpg",
    "微信图片_2026-03-04_113841_185.jpg",
    "微信图片_2026-03-04_113844_059.jpg",
  ],
  门4: [
    "微信图片_2026-03-04_113855_075.jpg",
    "微信图片_2026-03-04_113900_810.jpg",
    "微信图片_2026-03-04_113903_994.jpg",
  ],
  门5: [
    "微信图片_2026-03-04_113913_913.jpg",
    "微信图片_2026-03-04_113918_595.jpg",
    "微信图片_2026-03-04_113921_225.jpg",
    "微信图片_2026-03-04_113924_139.jpg",
    "微信图片_2026-03-04_113926_641.jpg",
    "微信图片_2026-03-04_113929_329.jpg",
    "微信图片_2026-03-04_113932_097.jpg",
    "微信图片_2026-03-04_113936_817.jpg",
    "微信图片_2026-03-04_113940_610.jpg",
    "微信图片_2026-03-04_113943_000.jpg",
    "微信图片_2026-03-04_113945_801.jpg",
    "微信图片_2026-03-04_113948_641.jpg",
  ],
  门6: [
    "微信图片_2026-03-04_114033_049.jpg",
    "微信图片_2026-03-04_114036_098.jpg",
    "微信图片_2026-03-04_114038_713.jpg",
    "微信图片_2026-03-04_114042_552.jpg",
    "微信图片_20260304104307_8_451.jpg",
  ],
  门7: [
    "微信图片_2026-03-04_114051_666.jpg",
    "微信图片_2026-03-04_114056_601.jpg",
    "微信图片_2026-03-04_114058_938.jpg",
    "微信图片_2026-03-04_114101_673.jpg",
    "微信图片_2026-03-04_114104_042.jpg",
    "微信图片_2026-03-04_114106_210.jpg",
    "微信图片_2026-03-04_114108_634.jpg",
    "微信图片_2026-03-04_114111_569.jpg",
    "微信图片_2026-03-04_114114_250.jpg",
    "微信图片_2026-03-04_114118_785.jpg",
    "微信图片_2026-03-04_114121_827.jpg",
    "微信图片_2026-03-04_114124_488.jpg",
    "微信图片_2026-03-04_114128_585.jpg",
    "微信图片_2026-03-04_114130_737.jpg",
    "微信图片_2026-03-04_114133_169.jpg",
    "微信图片_2026-03-04_114135_833.jpg",
    "微信图片_2026-03-04_114137_906.jpg",
  ],
  门8: [
    "微信图片_2026-03-04_114149_345.jpg",
    "微信图片_2026-03-04_114154_065.jpg",
  ],
  门9: [
    "微信图片_2026-03-04_114400_097.jpg",
    "微信图片_2026-03-04_114404_786.jpg",
    "微信图片_2026-03-04_114407_074.jpg",
    "微信图片_2026-03-04_114409_458.jpg",
    "微信图片_2026-03-04_114411_618.jpg",
  ],
  门10: [
    "微信图片_2026-03-04_114421_233.jpg",
    "微信图片_2026-03-04_114433_483.jpg",
    "微信图片_2026-03-04_114435_531.jpg",
  ],
  门11: [
    "微信图片_2026-03-04_114506_506.jpg",
    "微信图片_2026-03-04_114519_474.jpg",
    "微信图片_2026-03-04_114521_978.jpg",
    "微信图片_2026-03-04_114524_249.jpg",
    "微信图片_2026-03-04_114528_012.jpg",
    "微信图片_2026-03-04_114530_514.jpg",
  ],
  门12: [
    "微信图片_2026-03-04_114538_795.jpg",
    "微信图片_2026-03-04_114548_250.jpg",
    "微信图片_2026-03-04_114550_281.jpg",
    "微信图片_2026-03-04_114555_994.jpg",
    "微信图片_2026-03-04_114558_729.jpg",
    "微信图片_2026-03-04_114600_747.jpg",
  ],
};

const doorMeta: { folder: string; nameZh: string; nameEn: string }[] = [
  { folder: "门1", nameZh: "简约平开门 A", nameEn: "Simple flush door A" },
  { folder: "门2", nameZh: "实木复合门 B", nameEn: "Engineered wood door B" },
  { folder: "门3", nameZh: "现代窄框门 C", nameEn: "Modern narrow frame door C" },
  { folder: "门4", nameZh: "轻奢玻璃门 D", nameEn: "Glass accent door D" },
  { folder: "门5", nameZh: "多款式系列 E", nameEn: "Multi-style series E" },
  { folder: "门6", nameZh: "商用门型 F", nameEn: "Commercial door F" },
  { folder: "门7", nameZh: "全系列展示 G", nameEn: "Full series G" },
  { folder: "门8", nameZh: "简约双门 H", nameEn: "Simple double door H" },
  { folder: "门9", nameZh: "装饰门型 I", nameEn: "Decorative door I" },
  { folder: "门10", nameZh: "室内平开门 J", nameEn: "Interior flush door J" },
  { folder: "门11", nameZh: "高端定制门 K", nameEn: "Premium custom door K" },
  { folder: "门12", nameZh: "出口标准门 L", nameEn: "Export standard door L" },
];

export const doorsList: DoorItem[] = doorMeta.map((m, i) => {
  const images = imageList[m.folder] ?? [];
  return {
    id: `door-${i + 1}`,
    slug: `men${i + 1}`,
    folder: m.folder,
    nameZh: m.nameZh,
    nameEn: m.nameEn,
    images,
    cover: images[0] ? `${base}/${m.folder}/${images[0]}` : "",
  };
});

export function getDoorBySlug(slug: string): DoorItem | undefined {
  return doorsList.find((d) => d.slug === slug);
}

export function getDoorImages(door: DoorItem): string[] {
  return door.images.map((img) => `${base}/${door.folder}/${img}`);
}

export const heroVideoSrc = `${base}/视频素材.mp4`;
export const heroVideoSrc2 = `${base}/视频素材2.mp4`;
