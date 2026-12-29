# MemorySize 屬性 (Document 物件)

檢索或設定文件的每個大塊的最大記憶體大小。該值以位元為單位：n 表示 2 的 n 次方個位元組，範圍為 16 到 31。可以在 **自訂** 對話方塊的 [**進階** 頁面](../../dlg/customize/advanced/index) 上的 **記憶體大小** 文字方塊中指定預設值。 屬性擷取（n = document.MemorySize）總會成功，但設定（document.MemorySize = n）可能會拋出例外，如果文件已經使用比指定大小更大的記憶體大小。

### \[JavaScript\]

```javascript
n = document.MemorySize;
document.MemorySize = n;
```

### \[VBScript\]

```vbscript
n = document.MemorySize
document.MemorySize = n
```

## 範例

### \[JavaScript\]

以下範例會以位元組為單位顯示一個記憶體區塊的大小。

```javascript
alert( Math.pow( 2, document.MemorySize ) );
```

## 版本

支援 EmEditor v17.8 或之後的版本。
