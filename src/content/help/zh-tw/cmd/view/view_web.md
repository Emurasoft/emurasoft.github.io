# 網頁瀏覽器命令

## 摘要

顯示或隱藏網頁瀏覽器。

## 說明

顯示或隱藏網頁瀏覽器。如果無法使用 Microsoft Edge WebView2 Runtime，則無法使用此命令。

## 執行方法

- 預設功能表: **檢視** \> **網頁瀏覽器**
- [所有命令](../tools/all_commands): **檢視** \> **網頁瀏覽器**
- 工具列: ![網頁瀏覽器](../../images/view_web.webp)
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_VIEW_WEB (23243)
```

## 巨集

### \[JavaScript\]

```javascript
WebBar.Visible = !WebBar.Visible;
```

### \[VBScript\]

```vbscript
WebBar.Visible = Not WebBar.Visible
```
