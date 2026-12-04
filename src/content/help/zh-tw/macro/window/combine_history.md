# CombineHistory 屬性 (Window 對象)

指定要不要合併復原/重做記錄。

## 

### \[JavaScript\]

```javascript
b = CombineHistory;
CombineHistory = b;
```

### \[VBScript\]

```vbscript
b = CombineHistory
CombineHistory = b;
```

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

支持 EmEditor Professional 15.5 或之後的版本。
