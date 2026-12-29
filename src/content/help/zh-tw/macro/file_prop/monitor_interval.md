# MonitorInterval 屬性 (FileProp 物件)

此設定在 22.5 或之後的版本中沒有作用。檔案變更時，EmEditor 會收到 Windows 的訊息，因此不需要時間間隔。

### \[JavaScript\]

```javascript
n = object.MonitorInterval;
object.MonitorInterval = n;
```

### \[VBScript\]

```vbscript
n = object.MonitorInterval
object.MonitorInterval = n
```

## 參數

`n`

指定 1 到 255 之間的值。如果值超出此範圍，會出現錯誤。

## 版本

支援 EmEditor 7.00 或之後的版本。
