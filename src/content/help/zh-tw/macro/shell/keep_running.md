# KeepRunning 屬性 (Shell 物件)

檢索或設定旗標以在使用 V8 時繼續執行巨集。

### \[JavaScript\]

```javascript
b = shell.KeepRunning;
shell.KeepRunning = b;
```

### \[VBScript\]

```vbscript
b = shell.KeepRunning
shell.KeepRunning = b
```

## 備註

一般情況下，V8 巨集會在最後一行之後結束，即使 `fetch` 或 `setTimeout` 等非同步函式尚未完成也一樣。請在呼叫這類函式之前將此屬性設定為 true，並在工作完成時設定為 false。如果此屬性一直是 true，巨集就不會結束，直到您在 **巨集** 功能表中選擇 [**停止**](../../cmd/macros/macro_stop) 為止。

此屬性對 JScript 和 VBScript 巨集沒有作用。

## 範例

### \[JavaScript\]

以下範例會等待一秒，然後插入文字。

```javascript
#language = "V8"
shell.KeepRunning = true;
setTimeout( function() {
	document.write( "Hello!" );
	shell.KeepRunning = false;
}, 1000 );
```

## 版本

支援 EmEditor Professional Version 23.1 或之後的版本。
