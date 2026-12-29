# Redo 方法 (Document 对象)

用 [**Undo** 命令](../../cmd/edit/edit_undo) 重做上次撤消的动作。

### \[JavaScript\]

```javascript
document.Redo();
```

### \[VBScript\]

```vbscript
document.Redo
```

## 示例

### \[JavaScript\]

下面的示例撤消上一次操作，然后重做该操作。

```javascript
document.Undo();
document.Redo();
```

## 版本

支持 EmEditor 4.00 或之后的版本。
