# QueryStatusByID 方法 (Editor 物件)

檢索指定命令的目前狀態，是否已被勾選和啟用。

### \[JavaScript\]

```javascript
nStatus = editor.QueryStatusByID( nID );
```

### \[VBScript\]

```vbscript
nStatus = editor.QueryStatusByID( nID )
```

## 參數

`nID`

指定表示要查詢的命令 ID 的整數。詳見 **[命令參考](../../cmd/index)** 來檢視可用命令清單。不是所有命令都可以或被支援。

## 返回值

返回下列值的組合。

|     |     |
| --- | --- |
| eeStatusEnabled | 命令被啟用。 |
| eeStatusLatched | 命令被勾選。 |

## 範例

### \[JavaScript\]

以下範例會在自動換行開啟時將其關閉。「不換行」命令的 ID 為 4208。

```javascript
if( !( editor.QueryStatusByID( 4208 ) & eeStatusLatched ) ) {
	editor.ExecuteCommandByID( 4208 );
}
```

## 版本

支援 EmEditor 4.00 或之後的版本。
