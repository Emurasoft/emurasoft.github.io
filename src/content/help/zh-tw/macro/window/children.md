# Children 屬性 (Window 物件)

返回代表子視窗的 [`Windows` 集合](../windows/index)。

### \[JavaScript\]

```javascript
wnds = wnd.Children;
```

### \[VBScript\]

```vbscript
Set wnds = wnd.Children
```

## 備註

該集合包含所有子系視窗，而不僅是直接子視窗。

## 範例

### \[JavaScript\]

以下範例會列出 EmEditor 視窗內各個視窗的類別名稱。

```javascript
OutputBar.Visible = true;
wnds = Window.Children;
for( i = 1; i <= wnds.Count; i++ ) {
	OutputBar.writeln( wnds.Item( i ).ClassName );
}
```

## 版本

支援 EmEditor 7.00 或之後的版本。
