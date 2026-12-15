# CombineHistory 屬性 (Window 對象)

返回或設定是否合併復原/重做記錄。

### \[JavaScript\]

```javascript
b = CombineHistory;
CombineHistory = b;
```

### \[VBScript\]

```vbscript
b = CombineHistory
CombineHistory = b
```

## 備註

巨集結束時，此屬性會重設為 false。如果 Window 對象不是 EmEditor 視窗，會發生錯誤。

## 範例

### \[JavaScript\]

```javascript
CombineHistory = true;
document.writeln( "ABC" );
document.writeln( "DEF" );
CombineHistory = false;
```

### \[VBScript\]

```vbscript
CombineHistory = True
document.writeln "ABC"
document.writeln "DEF"
CombineHistory = False
```

## 版本

支援 EmEditor Professional 15.5 或之後的版本。
