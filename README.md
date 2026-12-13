# Alex Deng (鄧吉超) — Portfolio & Live Projects

> 🌐 **個人網站首頁（Live Site）**：[https://jcdeng1.github.io/](https://jcdeng1.github.io/)

這個 Repository 託管我的個人作品集網站與部分網頁工具，所有可線上直接開啟的專案連結如下：

## 可直接開啟的線上專案（Live Links）

| 專案名稱 | 說明 | 直接進入網址 |
| :--- | :--- | :--- |
| **個人作品集網站** | Alex Deng 雙語互動式個人網站 | [https://jcdeng1.github.io/](https://jcdeng1.github.io/) |
| **Myanmar Name Studio** | 緬甸取名與發音工作室（含語音範例） | [https://jcdeng1.github.io/myanmar-name-studio/](https://jcdeng1.github.io/myanmar-name-studio/) |
| **瞬記 SnapLedger Pro** | 拍照日記、自動記帳與 Apple Glass 離線 PWA | [https://jcdeng1.github.io/snapledger-pwa/](https://jcdeng1.github.io/snapledger-pwa/) |
| **PaperTrade 模擬交易** | 零基礎臺美股投資教學與模擬下單 PWA | [https://jcdeng1.github.io/papertrade-learning/](https://jcdeng1.github.io/papertrade-learning/) |
| **Trinx Free 2.0 3D** | 單車立體拆解、3×8 傳動模擬與維修保養 PWA | [https://jcdeng1.github.io/trinx-free2-3d/](https://jcdeng1.github.io/trinx-free2-3d/) |

## 換照片（Photos）

網站上的照片清單在 `photos.js`，順序就是 3D 環上的順序。用 `tools/photo.py` 管理，它會自動轉正、清掉 EXIF/GPS、調色、存兩種尺寸、算出頁面跟著變的顏色。

```bash
pip install pillow numpy                                   # 只要第一次

python tools/photo.py list                                 # 看目前的照片和代號
python tools/photo.py add ~/Downloads/IMG_1234.jpg --zh 雨後的街 --en "Street after rain" --at 3
python tools/photo.py replace petronas ~/Downloads/new.jpg # 換掉某張，標題不變
python tools/photo.py remove monkey                        # 刪掉某張
python tools/photo.py move kopitiam --at 1                 # 調順序（1 = 第一張）
```

想要原圖不調色就加 `--no-grade`。改完後 commit、push，GitHub Pages 幾分鐘內就會更新。
開場大圖是 `index.html` 裡的 `assets/photos/full/golden-avenue.jpg`，要換的話改那一行。
