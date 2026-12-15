# DiscardUndo 属性 (Window 对象)

返回或设置 EmEditor 是否丢弃撤消信息以提高替换、插入或删除的速度。

### \[JavaScript\]

```javascript
b = DiscardUndo;
DiscardUndo = b;
```

### \[VBScript\]

```vbscript
b = DiscardUndo
DiscardUndo = b
```

## 备注

宏结束时，此属性会重置为 false。如果 Window 对象不是 EmEditor 窗口，则会发生错误。

## 版本

支持 EmEditor 14.4 或之后的版本。
