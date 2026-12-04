# Item 属性 (Windows 集合)

为指定索引的窗口检索窗口对象。

## 

### \[JavaScript\]

```javascript
wnd = shell.windows.Item( Index );
```

### \[VBScript\]

```vbscript
wnd = shell.windows.Item( Index )
```

## 参数

_Index_

用以 1 为基准的整数指定窗口的索引。

## 示例

### \[JavaScript\]

```javascript
alert( "Name of the first window: " + shell.windows.Item(1).Caption );
```

### \[VBScript\]

```vbscript
alert "Name of the first window: " + shell.windows.Item(1).Caption
```

## 版本

支持 EmEditor 7.00 或之后的版本。
