# Reset 方法 (Config 物件)

將組態的所有設定還原為預設值。

### \[JavaScript\]

```javascript
object.Reset( [ strName ] );
```

### \[VBScript\]

```vbscript
object.Reset [ strName ]
```

## 參數

`strName`

選用。指定要重設的預設組態名稱。如果省略，預設組態的目前的名稱會被使用。如果名稱不是預設組態之一，會出現錯誤。

## 備註

此方法只重設此物件的設定。要套用這些設定，請呼叫 [Save](save) 方法。

## 範例

### \[JavaScript\]

以下範例會在詢問之後重設目前的組態。

```javascript
cfg = document.Config;
if( confirm( "Reset the configuration " + cfg.Name + "?" ) ) {
	cfg.Reset();
	cfg.Save();
}
```

## 版本

支援 EmEditor 7.00 或之後的版本。
