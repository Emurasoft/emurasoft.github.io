# Stderr 方法 (Editor 对象)

将字符串写入标准错误。

### \[JavaScript\]

```javascript
editor.Stderr( str );
```

### \[VBScript\]

```vbscript
editor.Stderr str
```

## 参数

`str`

指定要写入标准错误的字符串。

## 示例

### \[JavaScript\]

下面的示例将消息写入标准错误。当批处理文件运行宏时，这很有用。

```javascript
editor.Stderr( "The file is empty.\r\n" );
```

## 版本

支持 EmEditor Professional v22.5 或之后的版本。
