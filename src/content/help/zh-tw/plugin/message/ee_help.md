# EE\_HELP

顯示說明中的指定頁面。您能明確地傳送該訊息或用 [Editor\_Help](../macro/editor_help) 內嵌函式。

```cpp
EE_HELP
wParam = 0
(LPCWSTR)lParam = szPageURL
```

## 參數

`szPageURL`

指定說明頁面的路徑，相對於說明的最上層，例如 `plugin/index.html`。不能使用完整的 URL。如果此參數為 NULL，則顯示說明的第一頁。

## 返回值

不使用返回值。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
