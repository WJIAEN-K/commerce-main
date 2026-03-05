# 素材目录说明

## 当前结构（符合 Next.js 规范）

- **可访问的静态素材** 位于：`commerce-main/public/doors/`
  - Next 约定：`public/` 下的文件会从站点根路径提供。
  - 页面中使用的路径为 `/doors/门1/xxx.jpg`、`/doors/视频素材.mp4` 等，对应即 `public/doors/` 下的文件。
- **数据与路径** 在 `lib/doors/data.ts` 中配置（`base = "/doors"`），与上述位置一致。

## 目录对应关系

| 用途           | 路径                         | 说明                    |
|----------------|------------------------------|-------------------------|
| 静态资源（使用） | `commerce-main/public/doors/` | 门图、视频，供页面引用   |
| 门产品数据      | `lib/doors/data.ts`          | 门列表、图片文件名等配置 |

## 仓库根目录的 `门门门/`

- 项目根目录下的 `门门门/` 是**原始素材备份**，与 `public/doors/` 内容一致（曾从此处复制到 public）。
- 应用**只读取** `commerce-main/public/doors/`，不会引用 `门门门/`。
- 若希望避免重复提交大文件，可将 `门门门/` 加入根目录 `.gitignore`；若需保留为唯一素材源，可定期从 `门门门/` 同步到 `public/doors/`。

## 更新素材时

1. 把新图/视频放入 `commerce-main/public/doors/` 对应子目录（或新建目录）。
2. 如需在门列表中展示，在 `lib/doors/data.ts` 的 `imageList` 和 `doorMeta` 中补充或修改配置。
