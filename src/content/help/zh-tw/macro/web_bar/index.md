# WebBar 物件

此物件是 EmEditor 的網頁瀏覽器。若要使用此物件，請寫 `WebBar`。V8 巨集還可以使用 `onLoad` 函式和 `web` 物件來讀取網頁的內容。請參閱[讀取網頁 (教學)](../tutorial/tutorial_webpage)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`scrollX`](scrollx) | 返回捲軸的水平位置。 |
| [`scrollY`](scrolly) | 返回捲軸的垂直位置。 |
| [`Visible`](visible) | 顯示或隱藏網頁瀏覽器。 |

## 方法

| 方法 | 說明 |
| --- | --- |
| [`Open`](open) | 開啟指定 URL 的網站。 |
| [`scrollBy`](scrollby) | 依指定的相對距離捲動視窗。 |
| [`scrollTo`](scrollto) | 將視窗捲動到指定的位置。 |
| [`SetFocus`](set_focus) | 將鍵盤焦點設定到網頁瀏覽器。 |

## 範例

### \[JavaScript\]

```javascript
WebBar.Open( "https://www.emeditor.com/" );
WebBar.SetFocus();
```

### \[VBScript\]

```vbscript
WebBar.Open "https://www.emeditor.com/"
WebBar.SetFocus
```

## 版本

支援 EmEditor Professional 版 23.0 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
scrollx
scrolly
visible
open
scrollby
scrollto
set_focus
```
