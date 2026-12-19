# FastView 屬性（Document 對象）

擷取或設定文件是否處於快速檢視模式。

### \[JavaScript\]

```javascript
bFastView = document.FastView;
document.FastView = bFastView;
```

### \[VBScript\]

```vbscript
bFastView = document.FastView
document.FastView = bFastView
```

## 備註

將此屬性設定為 `true` 會以快速檢視模式重新開啟文件；將其設定為 `false` 會以普通模式重新開啟文件，效果與 **快速檢視** 命令相同。如果文件已經處於指定模式，則不會發生任何操作。

此屬性只能對使用中的文件進行設定。如果文件無法切換到指定模式（例如文件尚未命名），則設定此屬性會失敗。

當文件以快速檢視模式開啟時，隨後對該文件的巨集調用會等待，直到 EmEditor 讀完該文件。

有關快速檢視模式下可用的功能，請參見[在快速檢視模式中開啟和編輯巨型檔案](../../howto/file/file_fast_view)。

## 範例

### \[JavaScript\]

```javascript
if( document.FastView )  alert( "The document is in Fast View mode." );
else  alert( "The document is not in Fast View mode." );
document.FastView = true;
```

### \[VBScript\]

```vbscript
If document.FastView Then
alert( "The document is in Fast View mode." )
Else
alert( "The document is not in Fast View mode." )
End If
document.FastView = True
```

## 版本

支援 EmEditor Professional 26.3 或更高版本。
