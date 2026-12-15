# CombineHistory 属性 (Window 对象)

返回或设置是否合并撤消/重做记录。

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

## 备注

宏结束时，此属性会重置为 false。如果 Window 对象不是 EmEditor 窗口，则会发生错误。

## 示例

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

支持 EmEditor Professional 15.5 或之后的版本。
